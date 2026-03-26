# Architecture

## System Overview

Reddit Discussion Monitor is a command-line application that queries Reddit's public API and returns organized search results. It follows a simple, linear data flow.

```
┌──────────┐     ┌──────────────┐     ┌────────────┐     ┌────────────┐
│  CLI     │────>│  Reddit      │────>│  Search    │────>│  Output    │
│  Input   │     │  Client      │     │  & Format  │     │  (stdout)  │
└──────────┘     └──────────────┘     └────────────┘     └────────────┘
                       │
                       ▼
                ┌──────────────┐
                │  Reddit API  │
                │  (OAuth2)    │
                └──────────────┘
```

## Components

### 1. CLI Entry Point (`src/index.ts`)

- Parses command-line arguments
- Validates input
- Orchestrates the search workflow
- Outputs results to stdout

### 2. Configuration (`src/config.ts`)

- Loads environment variables from `.env`
- Validates that required credentials are present
- Provides typed configuration to other modules

### 3. Reddit Client (`src/redditClient.ts`)

- Manages OAuth2 authentication (application-only flow)
- Handles token refresh before expiry
- Provides a typed HTTP client for Reddit API endpoints
- Sets proper User-Agent headers per Reddit's guidelines

### 4. Search Module (`src/searchPosts.ts`)

- Constructs search queries with filtering options
- Transforms Reddit's raw API response into structured results
- Formats output for human-readable display

## Authentication Flow

The application uses Reddit's **application-only OAuth2** flow (client credentials grant). This provides read-only access to public data without requiring a user login.

```
1. App sends client_id + client_secret to Reddit token endpoint
2. Reddit returns a short-lived access token
3. App uses the token for subsequent API requests
4. Token is refreshed automatically before expiry
```

## Data Flow

1. User provides a search query via CLI arguments
2. The app authenticates with Reddit API using stored credentials
3. A search request is sent to Reddit's search endpoint
4. Reddit returns matching public posts
5. Results are parsed, formatted, and displayed in the terminal
6. No data is persisted — results exist only during the CLI session

## Rate Limiting

The application respects Reddit's rate limits:
- Maximum 60 requests per minute for OAuth2 clients
- Built-in token refresh to avoid unnecessary re-authentication
- Single-request architecture (no background polling or bulk operations)

## Security

- API credentials are stored in `.env` (excluded from version control)
- No user data or search history is stored locally
- Application-only auth means no Reddit user account is associated with requests
