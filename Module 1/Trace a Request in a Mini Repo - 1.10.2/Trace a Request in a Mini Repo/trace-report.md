Entry: index.js:29 — GET /reports/:id matches and passes the request through the route chain.
Middleware: middleware/auth.js:5-33 — validates Bearer token, attaches req.user; invalid tokens return 401.
Handler: handlers/getReport.js:4-37 — fetches report, checks ownership, then returns report JSON.
Response: 200 / 401 / 403 / 404

Drift: handlers/getReport.js:39-45 (before fix) — awaits notifier.sendAccessLog inside the handler.
Consequence: Logging delays the client response and mixes an audit concern into report retrieval.
LU violated: LU 1.5 — Single Responsibility Principle
