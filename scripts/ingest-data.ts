import { config } from "dotenv";
config({ path: '.env' });
console.log('Environment loaded, YOUTUBE_API_KEY exists:', !!process.env.YOUTUBE_API_KEY);

import { ingestYouTubeTrending } from "@/lib/data/youtube-ingestion";
import { ingestRedditTrending } from "@/lib/data/reddit-ingestion";
import { ingestGoogleTrends } from "@/lib/data/google-trends-ingestion";
import { ingestProductHunt } from "@/lib/data/producthunt-ingestion";
import { ingestHackerNews } from "@/lib/data/hackernews-ingestion";
import { ingestGitHubTrending } from "@/lib/data/github-ingestion";
import { ingestLinkedInTrends } from "@/lib/data/linkedin-ingestion";
import { performClustering } from "@/lib/data/clustering";

async function main() {
  console.log("Starting data ingestion...");
  
  try {
    // Ingest YouTube trending data
    console.log("Ingesting YouTube trending data...");
    const youtubeCount = await ingestYouTubeTrending("US", 20);
    console.log(`Ingested ${youtubeCount} YouTube videos`);

    // Ingest Reddit trending data
    console.log("Ingesting Reddit trending data...");
    const redditCount = await ingestRedditTrending(['trending', 'popular', 'technology', 'entertainment'], 15);
    console.log(`Ingested ${redditCount} Reddit posts`);

    // Ingest Google Trends data
    console.log("Ingesting Google Trends data...");
    const trendsCount = await ingestGoogleTrends();
    console.log(`Ingested ${trendsCount} Google Trends`);

    // Ingest Product Hunt data
    console.log("Ingesting Product Hunt data...");
    const phCount = await ingestProductHunt(20);
    console.log(`Ingested ${phCount} Product Hunt posts`);

    // Ingest Hacker News data
    console.log("Ingesting Hacker News data...");
    const hnCount = await ingestHackerNews(30);
    console.log(`Ingested ${hnCount} Hacker News stories`);

    // Ingest GitHub Trending data
    console.log("Ingesting GitHub Trending data...");
    const githubCount = await ingestGitHubTrending(['javascript', 'python', 'typescript']);
    console.log(`Ingested ${githubCount} GitHub repositories`);

    // Ingest LinkedIn Trends data
    console.log("Ingesting LinkedIn Trends data...");
    const linkedinCount = await ingestLinkedInTrends();
    console.log(`Ingested ${linkedinCount} LinkedIn trends`);

    // Wait a bit for ML service to be ready
    await new Promise(resolve => setTimeout(resolve, 5000));

    // Perform clustering
    console.log("Performing clustering...");
    await performClustering();
    console.log("Clustering completed");

    console.log("Data ingestion completed successfully!");
  } catch (error) {
    console.error("Data ingestion failed:", error);
    process.exit(1);
  }
}

main();