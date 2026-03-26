# Compliance Notes

This project is designed for responsible, minimal use of Reddit's public data and API. It adheres to Reddit's [API Terms of Use](https://www.reddit.com/wiki/api-terms) and the [Reddit Developer Platform Rules](https://support.reddithelp.com/hc/en-us/articles/14945211791892-Developer-Platform-Rules).

## Core Principles

### 1. Public Data Only
- This tool only accesses publicly available Reddit content (posts and comments)
- No private messages, modmail, or restricted community data is accessed
- No user authentication is performed — the app uses application-only OAuth2

### 2. Read-Only — No Posting or Interaction
- The application is strictly read-only
- No posts, comments, replies, or messages are sent through this tool
- No automated content generation or submission capabilities exist
- No write endpoints are called

### 3. No Vote Manipulation
- The application does not upvote, downvote, or interact with any Reddit content
- No engagement metrics are artificially influenced

### 4. Minimal Data Access
- Only data necessary for the search and display function is retrieved
- No bulk data archival or systematic scraping is performed
- Results are displayed in the terminal session and are not persisted to any database or file system
- No personal user profiles are built or tracked
- No pagination-based bulk fetching — results are capped at 25 per request

### 5. No AI / LLM Training
- Reddit data accessed by this tool is not used to train, fine-tune, or evaluate any machine learning models, large language models (LLMs), or foundation models
- This tool is a CLI viewer, not a data pipeline

### 6. Deleted and Removed Content
- This tool does not cache or store Reddit content locally
- If Reddit removes or a user deletes content, it will naturally no longer appear in subsequent API responses
- No effort is made to preserve, archive, or reconstruct deleted or removed content

### 7. Rate Limit Compliance
- The application respects Reddit's API rate limits (60 requests/minute)
- Token refresh is managed to avoid unnecessary authentication requests
- The tool is designed for interactive, on-demand use — not continuous polling or background monitoring

### 8. User-Agent Transparency
- The application identifies itself with a descriptive User-Agent string
- This allows Reddit to identify the application and contact the developer if needed

### 9. No Redistribution
- Reddit data retrieved by this tool is not shared with third parties
- Results are only displayed locally to the user who runs the tool
- No APIs, dashboards, or external services are built on top of this data

## Future Considerations

If the project ever adds any write capabilities (such as posting or commenting) in the future:
- All actions will require explicit human review and confirmation before submission
- No fully automated posting will be implemented
- The tool will clearly disclose its bot status per Reddit's guidelines
- Write functionality will be opt-in and disabled by default

## Contact

If you have concerns about this project's use of the Reddit API, please open an issue on this repository.
