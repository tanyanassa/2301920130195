import fetch from "node-fetch";
import { logInfo, logError, logApiCall, logApiResponse, logAction } from "../logging-middleware/index.js";

const API_URL = "http://4.224.186.213/evaluation-service/notifications";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiZXhwIjoxNzgyNDUwNjA4LCJpYXQiOjE3NDU5OTA2MDgsImlzcyI6IkFmZm9yZG1lZCIsImp0aSI6IjhjMTc3ZWI3LWJmODAtNDYyMS05MTI0LTZkM2Y2MjU2NjM3ZSIsInN1YiI6InRhbnlhLjIzMDE5MjAxMzAxOTVAa2lldC5lZHUifSwiZW1haWwiOiJ0YW55YS4yMzAxOTIwMTMwMTk1QGtpZXQuZWR1IiwiaXNBZG1pbiI6ZmFsc2UsInVzZXJuYW1lIjoiMjMwMTkyMDEzMDE5NSJ9";

const WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

async function fetchAllNotifications() {
  logApiCall(API_URL, "GET");
  try {
    const res = await fetch(API_URL, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });
    const data = await res.json();
    logApiResponse(API_URL, res.status, { count: data.length });
    return data;
  } catch (err) {
    logError("Failed to fetch notifications", err);
    return [];
  }
}

function getPriorityScore(notification) {
  const weight = WEIGHTS[notification.Type] || 0;
  const time = new Date(notification.Timestamp).getTime();
  return weight * 1e13 + time;
}

async function getTopNNotifications(n = 10) {
  logAction("Fetching Priority Inbox", { topN: n });
  const notifications = await fetchAllNotifications();
  
  const sorted = notifications.sort((a, b) => 
    getPriorityScore(b) - getPriorityScore(a)
  );

  const topN = sorted.slice(0, n);
  logInfo("Priority Inbox Ready", { topN: n, returned: topN.length });
  return topN;
}

// Run
getTopNNotifications(10).then((result) => {
  console.log("\n=== TOP 10 PRIORITY NOTIFICATIONS ===\n");
  result.forEach((n, i) => {
    console.log(`${i + 1}. [${n.Type}] ${n.Message} - ${n.Timestamp}`);
  });
});