from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.cluster import HDBSCAN
import pandas as pd
from prophet import Prophet
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="ViralSense ML Service", version="1.0.0")

# Load models on startup
text_model = SentenceTransformer('all-MiniLM-L6-v2')

class EmbedRequest(BaseModel):
    text: Optional[str] = None
    image_url: Optional[str] = None

class EmbedResponse(BaseModel):
    embedding: List[float]

class ClusterRequest(BaseModel):
    embeddings: List[List[float]]

class ClusterResponse(BaseModel):
    labels: List[int]

class TimePoint(BaseModel):
    date: str
    popularity_score: float

class ForecastRequest(BaseModel):
    series: List[TimePoint]

class ForecastResponse(BaseModel):
    forecast: List[TimePoint]
    viral_score: float

@app.get("/")
async def root():
    return {"message": "ViralSense ML Service is running"}

@app.post("/embed", response_model=EmbedResponse)
async def embed(req: EmbedRequest):
    try:
        embeddings = []
        
        if req.text:
            text_embedding = text_model.encode(req.text)
            embeddings.append(text_embedding)
        
        # For now, we'll just use text embeddings
        # TODO: Add image embedding with CLIP
        if req.image_url:
            # Placeholder for image embedding
            image_embedding = np.zeros(384)  # Same dimension as text model
            embeddings.append(image_embedding)
        
        if not embeddings:
            raise HTTPException(status_code=400, detail="No text or image provided")
        
        # Combine embeddings (average if both text and image)
        combined = np.mean(embeddings, axis=0) if len(embeddings) > 1 else embeddings[0]
        
        return EmbedResponse(embedding=combined.tolist())
    
    except Exception as e:
        logger.error(f"Embedding error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/cluster", response_model=ClusterResponse)
async def cluster(req: ClusterRequest):
    try:
        if len(req.embeddings) < 2:
            return ClusterResponse(labels=[0] * len(req.embeddings))
        
        embeddings_array = np.array(req.embeddings)
        
        # Use HDBSCAN for clustering
        clusterer = HDBSCAN(min_cluster_size=2, metric='euclidean')
        labels = clusterer.fit_predict(embeddings_array)
        
        return ClusterResponse(labels=labels.tolist())
    
    except Exception as e:
        logger.error(f"Clustering error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/forecast", response_model=ForecastResponse)
async def forecast(req: ForecastRequest):
    try:
        if len(req.series) < 3:
            # Not enough data for forecasting
            return ForecastResponse(
                forecast=req.series,
                viral_score=50.0
            )
        
        # Prepare data for Prophet
        df = pd.DataFrame([
            {"ds": point.date, "y": point.popularity_score}
            for point in req.series
        ])
        df['ds'] = pd.to_datetime(df['ds'])
        
        # Fit Prophet model
        model = Prophet(daily_seasonality=True, yearly_seasonality=False)
        model.fit(df)
        
        # Make future predictions (7 days)
        future = model.make_future_dataframe(periods=7)
        forecast_result = model.predict(future)
        
        # Extract last 7 days of forecast
        forecast_points = []
        for i in range(-7, 0):
            row = forecast_result.iloc[i]
            forecast_points.append(TimePoint(
                date=row['ds'].strftime('%Y-%m-%d'),
                popularity_score=max(0, row['yhat'])
            ))
        
        # Calculate viral score based on trend
        recent_scores = [p.popularity_score for p in req.series[-3:]]
        forecast_scores = [p.popularity_score for p in forecast_points]
        
        recent_avg = np.mean(recent_scores)
        forecast_avg = np.mean(forecast_scores)
        
        # Viral score: 0-100 based on growth rate
        growth_rate = (forecast_avg - recent_avg) / (recent_avg + 0.001)
        viral_score = min(100, max(0, 50 + growth_rate * 100))
        
        return ForecastResponse(
            forecast=forecast_points,
            viral_score=viral_score
        )
    
    except Exception as e:
        logger.error(f"Forecasting error: {e}")
        # Return simple fallback
        return ForecastResponse(
            forecast=req.series[-7:] if len(req.series) >= 7 else req.series,
            viral_score=50.0
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)