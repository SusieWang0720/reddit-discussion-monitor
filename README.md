# Reddit Discussion Monitor

A read-only command-line tool for manually reviewing selected public Reddit discussions by keyword and subreddit.

## Purpose

This is a personal developer tool for exploring public Reddit threads without manually browsing multiple subreddits. It performs on-demand, read-only searches and displays results in the terminal for manual review.

## Features

- **Keyword Search** — Search selected public subreddits by keyword
- **Post & Comment Reading** — View public posts and top-level comments for context
- **Subreddit Filtering** — Narrow results to a specific subreddit
- **Read-Only Access** — Uses OAuth2 application-only auth; no write operations
- **Rate-Limit Aware** — Respects Reddit API rate limits with built-in throttling

## Why Reddit API

This tool uses Reddit's official API to:
- Retrieve public post and comment data through authenticated, rate-limited access
- Perform structured keyword searches in a stable, documented format
- Comply with Reddit's terms of service (no scraping or unofficial access)

## Why Not Devvit

This is an **external CLI application** that:
- Runs locally on the developer's own machine
- Outputs results to stdout for manual review
- Is not a Reddit-native interactive experience (no in-Reddit UI components)

Devvit is designed for building experiences within Reddit. This project runs outside Reddit and only reads public data through the API.

## Status

**Prototype in development.** Core search and display functionality is implemented. See [ROADMAP.md](ROADMAP.md) for planned improvements.

## Tech Stack

- **Runtime**: Node.js 18+
- **Language**: TypeScript
- **HTTP Client**: Axios
- **Reddit API**: OAuth2 application-only auth (read-only)

## Setup

### Prerequisites

- Node.js 18 or later
- A Reddit API application (create one at https://www.reddit.com/prefs/apps)

### Installation

```bash
git clone https://github.com/SusieWang0720/reddit-discussion-monitor.git
cd reddit-discussion-monitor
npm install
```

### Configuration

Copy the example environment file and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env` with your Reddit API credentials:

```env
REDDIT_CLIENT_ID=your_client_id
REDDIT_CLIENT_SECRET=your_client_secret
REDDIT_USER_AGENT=reddit-discussion-monitor/0.1.0
```

### Running

```bash
# Build
npm run build

# Run a search
npm start -- --query "your search term"

# Run with subreddit filter
npm start -- --query "typescript" --subreddit "programming"

# Development mode
npm run dev -- --query "your search term"
```

## Project Structure

```
reddit-discussion-monitor/
├── src/
│   ├── index.ts           # CLI entry point
│   ├── config.ts          # Configuration management
│   ├── redditClient.ts    # Reddit API client with OAuth2
│   └── searchPosts.ts     # Search and result formatting
├── docs/
│   ├── use-cases.md       # Example use cases
│   ├── architecture.md    # Technical architecture
│   ├── compliance.md      # Reddit API policy compliance
│   └── data-handling.md   # Data handling and privacy
├── .env.example           # Environment variable template
├── ROADMAP.md             # Development roadmap
├── LICENSE                # MIT License
└── README.md              # This file
```

## Documentation

- [Use Cases](docs/use-cases.md) — Example scenarios for this tool
- [Architecture](docs/architecture.md) — How the system is designed
- [Compliance](docs/compliance.md) — Reddit API policy compliance
- [Data Handling](docs/data-handling.md) — What data is accessed and how it is handled

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
