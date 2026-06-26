const API_URL = "http://4.224.186.213/evaluation-service/notifications";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiZXhwIjoxNzgyNDUwNjA4LCJpYXQiOjE3NDU5OTA2MDgsImlzcyI6IkFmZm9yZG1lZCIsImp0aSI6IjhjMTc3ZWI3LWJmODAtNDYyMS05MTI0LTZkM2Y2MjU2NjM3ZSIsInN1YiI6InRhbnlhLjIzMDE5MjAxMzAxOTVAa2lldC5lZHUifSwiZW1haWwiOiJ0YW55YS4yMzAxOTIwMTMwMTk1QGtpZXQuZWR1IiwiaXNBZG1pbiI6ZmFsc2UsInVzZXJuYW1lIjoiMjMwMTkyMDEzMDE5NSJ9";

export const WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export async function fetchNotifications({ limit = 20, page = 1, notification_type = "" } = {}) {
  const params = new URLSearchParams({ limit, page });
  if (notification_type) params.append("notification_type", notification_type);

  const res = await fetch(`${API_URL}?${params}`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  return res.json();
}

export function getPriorityScore(n) {
  const weight = WEIGHTS[n.Type] || 0;
  const time = new Date(n.Timestamp).getTime();
  return weight * 1e13 + time;
}

export function getTopN(notifications, n = 10) {
  return [...notifications]
    .sort((a, b) => getPriorityScore(b) - getPriorityScore(a))
    .slice(0, n);
}