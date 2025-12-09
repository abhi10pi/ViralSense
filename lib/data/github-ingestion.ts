import { config } from "dotenv";
config();

import { prisma } from "@/lib/prisma";
import { getEmbedding } from "@/lib/mlClient";
import axios from "axios";
import * as cheerio from "cheerio";

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

export async function ingestGitHubTrending(languages = ['javascript', 'python', 'typescript', 'rust', 'go']) {
  try {
    let totalProcessed = 0;

    // Scrape trending repositories
    for (const language of languages) {
      console.log(`Fetching GitHub trending for ${language}...`);
      
      const url = language === 'all' 
        ? 'https://github.com/trending?since=daily'
        : `https://github.com/trending/${language}?since=daily`;

      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'ViralSense-Bot/1.0',
          ...(GITHUB_TOKEN && { 'Authorization': `token ${GITHUB_TOKEN}` })
        }
      });

      const $ = cheerio.load(response.data);
      
      $('article.Box-row').each(async (_, element) => {
        try {
          const titleElement = $(element).find('h2 a');
          const repoName = titleElement.text().trim().replace(/\\s+/g, ' ');
          const repoPath = titleElement.attr('href');
          
          if (!repoName || !repoPath) return;

          const description = $(element).find('p.col-9').text().trim();
          const starsText = $(element).find('.octicon-star').parent().text().trim();
          const stars = parseInt(starsText.replace(/,/g, '')) || 0;
          const languageElement = $(element).find('[itemprop="programmingLanguage"]');
          const repoLanguage = languageElement.text().trim() || language;

          // Check if already exists
          const existing = await prisma.contentItem.findUnique({
            where: {
              platform_externalId: {
                platform: "github",
                externalId: repoPath.replace('/', '_'),
              },
            },
          });

          if (existing) return;

          // Create content item
          const contentItem = await prisma.contentItem.create({
            data: {
              platform: "github",
              externalId: repoPath.replace('/', '_'),
              title: repoName,
              description: description || `Trending ${repoLanguage} repository`,
              thumbnailUrl: null,
              tags: [repoLanguage, 'trending', 'repository'],
              language: "en",
              region: "Global",
              publishedAt: new Date(),
              rawMeta: {
                stars,
                language: repoLanguage,
                repoUrl: `https://github.com${repoPath}`,
                trendingPeriod: 'daily'
              },
            },
          });

          // Generate embeddings
          const text = `${repoName} ${description} ${repoLanguage} repository`;
          const embedding = await getEmbedding(text);

          await prisma.contentEmbedding.create({
            data: {
              contentItemId: contentItem.id,
              textEmbedding: embedding.embedding,
              combinedEmbedding: embedding.embedding,
            },
          });

          totalProcessed++;
          console.log(`Processed GitHub: ${repoName}`);
        } catch (error) {
          console.error(`Error processing GitHub repo:`, error);
        }
      });

      // Rate limiting
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    return totalProcessed;
  } catch (error) {
    console.error("GitHub trending ingestion error:", error);
    throw error;
  }
}