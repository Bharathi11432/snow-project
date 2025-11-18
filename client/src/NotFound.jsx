import { Typography, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Stack
      spacing={3}
      alignItems="center"
      sx={{ mt: 10, textAlign: "center" }}
    >
      <Typography variant="h4">404 - Page Not Found</Typography>

      <Button
        variant="contained"
        sx={{
          background: "linear-gradient(45deg, #2196F3, #9C27B0)",
          color: "#fff",
          paddingX: 3,
        }}
        onClick={() => navigate("/")}
      >
        Go to Home
      </Button>
    </Stack>
  );
}
