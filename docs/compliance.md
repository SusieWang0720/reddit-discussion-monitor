# Compliance Notes

This project is designed for responsible use of Reddit's public data and API. It adheres to Reddit's [API Terms of Use](https://www.reddit.com/wiki/api-terms) and the [Reddit Developer Platform Rules](https://support.reddithelp.com/hc/en-us/articles/14945211791892-Developer-Platform-Rules).

## Core Principles

### 1. Public Data Only
- This tool only accesses publicly available Reddit content (posts and comments)
- No private messages, modmail, or restricted community data is accessed
- No user authentication is performed — the app uses application-only OAuth2

### 2. No Spam or Automated Posting
- The application is strictly read-only
- No posts, comments, replies, or messages are sent through this tool
- No automated content generation or submission capabilities exist

### 3. No Vote Manipulation
- The application does not upvote, downvote, or interact with any Reddit content
- No engagement metrics are artificially influenced

### 4. Minimal Data Collection
- Only data necessary for the search and display function is retrieved
- No bulk data archival or systematic scraping is performed
- Search results are displayed in-session and not persisted to a database
- No personal user profiles are built or tracked

### 5. Rate Limit Compliance
- The application respects Reddit's API rate limits (60 requests/minute)
- Token refresh is managed to avoid unnecessary authentication requests
- The tool is designed for interactive, on-demand use — not continuous polling

### 6. User-Agent Transparency
- The application identifies itself with a descriptive User-Agent string
- This allows Reddit to identify and contact the developer if needed

## Future Considerations

If the project adds any write capabilities (such as posting or commenting) in the future:
- All actions will require explicit human review and confirmation
- No fully automated posting will be implemented
- The tool will clearly disclose its bot status per Reddit's guidelines

## Contact

If you have concerns about this project's use of the Reddit API, please open an issue on this repository.
