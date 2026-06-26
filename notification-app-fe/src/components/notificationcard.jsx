import { Card, CardContent, Typography, Chip, Box } from "@mui/material";

const typeColors = {
  Placement: "success",
  Result: "warning",
  Event: "info",
};

export default function NotificationCard({ notification, isNew }) {
  return (
    <Card
      sx={{
        mb: 2,
        border: isNew ? "2px solid #1a237e" : "1px solid #e0e0e0",
        backgroundColor: isNew ? "#e8eaf6" : "#fff",
        borderRadius: 2,
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Chip
            label={notification.Type}
            color={typeColors[notification.Type] || "default"}
            size="small"
          />
          {isNew && <Chip label="NEW" color="primary" size="small" />}
        </Box>
        <Typography variant="body1" mt={1} fontWeight={isNew ? "bold" : "normal"}>
          {notification.Message}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {new Date(notification.Timestamp).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
}