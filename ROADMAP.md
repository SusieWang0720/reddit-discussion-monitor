# Roadmap

Development plan for Reddit Discussion Monitor.

## Phase 1 — Foundation (Current)

- [x] Create repository structure
- [x] Set up TypeScript project configuration
- [x] Implement Reddit OAuth2 client (application-only)
- [x] Add public thread search by keyword
- [x] CLI interface with argument parsing
- [x] Add compliance and usage documentation

## Phase 2 — Enhanced Search

- [ ] Add result filtering by date range
- [ ] Add result filtering by minimum score/comments
- [ ] Support multi-keyword search queries
- [ ] Add subreddit discovery (find relevant subreddits for a topic)
- [ ] Paginated results with `--page` flag

## Phase 3 — Data Organization

- [ ] Export results to JSON file
- [ ] Export results to CSV file
- [ ] Add tagging/categorization of results
- [ ] Save search configurations as presets
- [ ] Generate summary reports from search results

## Phase 4 — Monitoring

- [ ] Scheduled search with configurable intervals
- [ ] Desktop notifications for new results
- [ ] Diff view (show only new posts since last run)
- [ ] Search history and result deduplication

## Phase 5 — Polish

- [ ] Add unit tests for core modules
- [ ] Add integration tests with mock API responses
- [ ] Interactive mode (prompt-based interface)
- [ ] Configuration file support (`.rdmrc`)
- [ ] Improve error messages and logging
