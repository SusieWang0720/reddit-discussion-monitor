import { loadConfig } from "./config";
import { RedditClient } from "./redditClient";
import { searchPosts, formatResults, SearchOptions } from "./searchPosts";

function parseArgs(args: string[]): SearchOptions {
  const options: SearchOptions = { query: "" };

  for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
      case "--query":
      case "-q":
        options.query = args[++i] || "";
        break;
      case "--subreddit":
      case "-s":
        options.subreddit = args[++i];
        break;
      case "--sort":
        options.sort = args[++i] as SearchOptions["sort"];
        break;
      case "--limit":
      case "-n":
        options.limit = parseInt(args[++i], 10);
        break;
    }
  }

  return options;
}

function printUsage(): void {
  console.log(`
Reddit Discussion Monitor — Search public Reddit discussions

Usage:
  npm start -- --query <search term> [options]

Options:
  --query, -q <term>       Search query (required)
  --subreddit, -s <name>   Limit search to a specific subreddit
  --sort <method>          Sort by: relevance, hot, top, new, comments
  --limit, -n <count>      Number of results (max 25, default 10)

Examples:
  npm start -- --query "typescript best practices"
  npm start -- -q "react hooks" -s "reactjs" --sort top -n 5
  `);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    printUsage();
    process.exit(0);
  }

  const options = parseArgs(args);

  if (!options.query) {
    console.error("Error: --query is required.\n");
    printUsage();
    process.exit(1);
  }

  try {
    const config = loadConfig();
    const client = new RedditClient(config);

    console.log(`Searching for: "${options.query}"`);
    if (options.subreddit) {
      console.log(`Subreddit: r/${options.subreddit}`);
    }
    console.log("");

    const results = await searchPosts(client, options);
    console.log(formatResults(results));

    if (args.includes("--json")) {
      console.log("\n--- JSON Output ---");
      console.log(JSON.stringify(results, null, 2));
    }
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Error: ${error.message}`);
    } else {
      console.error("An unexpected error occurred.");
    }
    process.exit(1);
  }
}

main();
