# Reddit Discussion Monitor

An external application for monitoring and organizing public Reddit discussions relevant to products, developer topics, and communities.

## Purpose

This tool helps users discover, track, and organize relevant public Reddit threads more efficiently. Instead of manually browsing multiple subreddits, it aggregates and filters public discussions based on keywords, topics, and communities — saving time and surfacing insights that matter.

## Features

- **Keyword Search** — Search public Reddit threads by keyword across multiple subreddits
- **Post & Comment Retrieval** — Read public posts and top-level comments for context
- **Subreddit Filtering** — Focus monitoring on specific communities
- **Result Export** — Export organized results as JSON for further analysis
- **Rate-Limit Aware** — Respects Reddit API rate limits with built-in throttling

## Why Reddit API

The app relies on Reddit's official API to:
- Retrieve public post and comment data with proper metadata (scores, timestamps, flair)
- Perform structured searches that go beyond what web scraping can reliably provide
- Respect Reddit's rate limits and terms of service through authenticated access
- Access data in a stable, documented format

## Why Not Devvit

This is an **external application** that:
- Runs outside of Reddit on the user's own infrastructure
- Depends on its own backend services and local storage
- Processes and organizes data independently of Reddit's platform
- Is not a Reddit-native interactive experience (no in-Reddit UI components)

Devvit is designed for building experiences within Reddit itself. This project operates externally and only reads public data through the API.

## Status

**Prototype in development.** Core search and retrieval functionality is implemented. See [ROADMAP.md](ROADMAP.md) for planned features.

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
git clone https://github.com/your-username/reddit-discussion-monitor.git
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
│   ├── use-cases.md       # Product use cases
│   ├── architecture.md    # Technical architecture
│   └── compliance.md      # Data usage and compliance notes
├── .env.example           # Environment variable template
├── ROADMAP.md             # Development roadmap
├── LICENSE                # MIT License
└── README.md              # This file
```

## Documentation

- [Use Cases](docs/use-cases.md) — What problems this tool solves
- [Architecture](docs/architecture.md) — How the system is designed
- [Compliance](docs/compliance.md) — Data handling and Reddit API policy compliance

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
