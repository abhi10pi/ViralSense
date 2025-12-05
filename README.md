# ViralSense - AI Trend Intelligence Platform

A real-time trend radar + AI creative strategist for marketers. Predict viral content, analyze trends, and generate campaign ideas.

## 🚀 Features

- **Trend Detection**: Continuously analyze YouTube, Reddit, Pinterest, and Google Trends
- **Viral Forecasting**: Predict which trends will go viral in the next 7 days
- **Campaign Generation**: Generate platform-specific campaign ideas, ad copy, and creative briefs
- **Real-time Analytics**: Track trend popularity and viral potential scores

## 🏗️ Architecture

- **Frontend + Backend API**: Next.js (App Router, TypeScript)
- **Database**: PostgreSQL + Prisma ORM
- **ML Service**: Python + FastAPI (embeddings, clustering, forecasting)
- **Styling**: TailwindCSS
- **Charts**: Recharts

## 📦 Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Environment Variables

Copy `.env.example` to `.env` and fill in your API keys:

```bash
cp .env.example .env
```

Required variables:
- `DATABASE_URL`: PostgreSQL connection string
- `OPENAI_API_KEY`: For campaign generation
- `YOUTUBE_API_KEY`: For YouTube data ingestion
- `ML_SERVICE_URL`: Python ML service URL (default: http://localhost:8000)

### 3. Set up Database

```bash
npm run db:push
```

### 4. Start ML Service

```bash
cd ml-service
pip install -r requirements.txt
python main.py
```

### 5. Start Next.js App

```bash
npm run dev
```

## 🔄 Data Ingestion

To populate the system with trending data:

```bash
npx tsx scripts/ingest-data.ts
```

This will:
1. Fetch trending YouTube videos
2. Generate embeddings for content
3. Perform clustering to identify trends
4. Calculate viral scores

## 📊 Usage

1. **View Trends**: Navigate to `/trends` to see emerging trend clusters
2. **Trend Details**: Click on any trend to see detailed analysis and example content
3. **Generate Campaigns**: Use the "Generate Campaign Pack" button to create AI-powered campaign ideas
4. **Manage Brands**: Add your brands at `/brands` for personalized campaign generation

## 🛠️ Development

### Project Structure

```
├── app/                 # Next.js App Router pages
├── components/          # React components
├── lib/                 # Utilities and services
│   ├── data/           # Data ingestion scripts
│   └── llm/            # LLM prompts and generation
├── ml-service/         # Python FastAPI ML service
├── prisma/             # Database schema
└── scripts/            # Utility scripts
```

### API Routes

- `GET /api/trends/top` - Get trending clusters
- `GET /api/trends/[id]` - Get trend details
- `POST /api/brands` - Create brand
- `POST /api/campaigns/generate` - Generate campaign pack

### ML Service Endpoints

- `POST /embed` - Generate embeddings for text/images
- `POST /cluster` - Cluster embeddings
- `POST /forecast` - Time series forecasting

## 🔮 Roadmap

### Phase 1 (Current)
- ✅ Basic data ingestion (YouTube)
- ✅ Embeddings and clustering
- ✅ Simple forecasting
- ✅ Campaign generation

### Phase 2
- [ ] Reddit data ingestion
- [ ] Pinterest trends integration
- [ ] Google Trends API
- [ ] Advanced forecasting models
- [ ] Image style analysis

### Phase 3
- [ ] Real-time data streaming
- [ ] Advanced viral prediction
- [ ] Multi-brand campaign optimization
- [ ] API for external integrations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details