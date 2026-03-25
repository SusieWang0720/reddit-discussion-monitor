import { RedditClient } from "./redditClient";

interface RedditPostData {
  title: string;
  selftext: string;
  subreddit: string;
  author: string;
  score: number;
  num_comments: number;
  url: string;
  permalink: string;
  created_utc: number;
}

interface RedditListingChild {
  kind: string;
  data: RedditPostData;
}

interface RedditListing {
  kind: string;
  data: {
    children: RedditListingChild[];
    after: string | null;
  };
}

export interface SearchResult {
  title: string;
  subreddit: string;
  author: string;
  score: number;
  comments: number;
  url: string;
  created: string;
  preview: string;
}

export interface SearchOptions {
  query: string;
  subreddit?: string;
  sort?: "relevance" | "hot" | "top" | "new" | "comments";
  limit?: number;
}

export async function searchPosts(
  client: RedditClient,
  options: SearchOptions
): Promise<SearchResult[]> {
  const { query, subreddit, sort = "relevance", limit = 10 } = options;

  const endpoint = subreddit
    ? `/r/${subreddit}/search`
    : "/search";

  const params: Record<string, string> = {
    q: query,
    sort,
    limit: String(Math.min(limit, 25)),
    restrict_sr: subreddit ? "true" : "false",
    type: "link",
  };

  const listing = await client.get<RedditListing>(endpoint, params);

  return listing.data.children.map((child) => {
    const post = child.data;
    return {
      title: post.title,
      subreddit: post.subreddit,
      author: post.author,
      score: post.score,
      comments: post.num_comments,
      url: `https://reddit.com${post.permalink}`,
      created: new Date(post.created_utc * 1000).toISOString(),
      preview:
        post.selftext.length > 200
          ? post.selftext.slice(0, 200) + "…"
          : post.selftext || "(no text content)",
    };
  });
}

export function formatResults(results: SearchResult[]): string {
  if (results.length === 0) {
    return "No results found.";
  }

  const lines: string[] = [];
  lines.push(`Found ${results.length} result(s):\n`);

  for (const [i, r] of results.entries()) {
    lines.push(`[${i + 1}] ${r.title}`);
    lines.push(`    r/${r.subreddit} · ${r.score} pts · ${r.comments} comments`);
    lines.push(`    ${r.url}`);
    lines.push(`    ${r.created}`);
    if (r.preview !== "(no text content)") {
      lines.push(`    ${r.preview}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}
