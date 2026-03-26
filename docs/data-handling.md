# Data Handling

This document describes what Reddit data this tool accesses, how it is used, and how it is handled.

## What Data Is Accessed

This tool retrieves the following fields from Reddit's public search API:

| Field | Purpose |
|-------|---------|
| `title` | Display post title in search results |
| `selftext` | Show a brief text preview (first 200 characters) |
| `subreddit` | Display which community the post belongs to |
| `author` | Display the post author's username |
| `score` | Show community engagement level |
| `num_comments` | Show discussion activity |
| `permalink` | Generate a link to the original Reddit thread |
| `created_utc` | Display when the post was created |

No additional fields are requested. No user profile data, private messages, modmail, or account metadata is accessed.

## How Data Is Used

- Results are displayed in the terminal (stdout) for manual review
- The user reads the output and may click through to Reddit to view full threads
- No analysis, aggregation, or trend computation is performed on the data

## Data Storage

- **No database**: This tool does not use any database (SQL, NoSQL, or otherwise)
- **No file output by default**: Results are printed to the terminal and not written to disk
- **No caching**: API responses are not cached between sessions
- **No logs**: No search queries or results are logged to files

The tool is stateless. Each run is independent and leaves no data behind.

## Data Retention

- Data exists only in memory during the CLI session
- Once the process exits, all retrieved data is discarded
- No historical data, search history, or result archives are maintained

## Deleted / Removed Content

- If a post or comment has been deleted by its author or removed by moderators, it will not appear in Reddit's API response and therefore will not be shown by this tool
- No effort is made to detect, preserve, or reconstruct deleted content

## Third-Party Sharing

- No Reddit data is sent to any third-party service, API, or external system
- No data is shared with other users
- No analytics, telemetry, or usage tracking is implemented

## AI / Machine Learning

- No Reddit data accessed by this tool is used for training, fine-tuning, or evaluating machine learning models or LLMs
- This tool is a terminal viewer, not a data collection pipeline

## Contact

For questions about data handling, please open an issue on this repository.
