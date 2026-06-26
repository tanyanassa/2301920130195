# Logging Middleware
Custom logging middleware using Winston for the Affordmed Campus Evaluation.

## Setup
```bash
cd logging-middleware
npm install
```
## Usage in Backend (Express)
```js
import { requestLogger, logError, logInfo } from "../logging-middleware/index.js";
app.use(requestLogger); // HTTP logs
logInfo("Server started", { port: 3001 });
logError("Something failed", error);
```
## Usage in Frontend (React)
```js
import { logApiCall, logApiResponse, logAction, logError } from "../logging-middleware/index.js";
logApiCall("/evaluation-service/notifications", "GET");
logAction("Priority Inbox Loaded", { topN: 10 });
```
## Log Files
- `logs/combined.log` - all logs
- `logs/error.log` - errors only