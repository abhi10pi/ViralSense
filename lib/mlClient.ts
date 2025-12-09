const ML_BASE_URL = process.env.ML_SERVICE_URL || "http://localhost:8000";

export async function getEmbedding(text?: string, imageUrl?: string) {
  const res = await fetch(`${ML_BASE_URL}/embed`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, image_url: imageUrl }),
  });

  if (!res.ok) throw new Error("ML service error");
  return res.json() as Promise<{ embedding: number[] }>;
}

export async function getForecast(series: { date: string; popularity_score: number }[]) {
  const res = await fetch(`${ML_BASE_URL}/forecast`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ series }),
  });

  if (!res.ok) throw new Error("ML service error");
  return res.json() as Promise<{ forecast: typeof series; viral_score: number }>;
}

export async function clusterEmbeddings(embeddings: number[][]) {
  const res = await fetch(`${ML_BASE_URL}/cluster`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ embeddings }),
  });

  if (!res.ok) throw new Error("ML service error");
  return res.json() as Promise<{ labels: number[] }>;
}