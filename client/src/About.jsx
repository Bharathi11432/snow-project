import React from "react";
import {
  Box,
  Typography,
  Container,
  Divider,
  List,
  ListItem,
  ListItemText,
  useTheme,
  Paper,
} from "@mui/material";

export default function About() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: isDark
          ? "linear-gradient(to right, #0f2027, #203a43, #2c5364)"
          : "linear-gradient(to right, #e3f2fd, #ffffff)",
        backgroundAttachment: "fixed",
        py: 6,
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={6}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            backgroundColor: isDark ? "#121212" : "#ffffffcc",
            backdropFilter: "blur(10px)",
          }}
        >
          <Box
            component="img"
            src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg"
            alt="RBS IT Automation"
            sx={{
              width: "100%",
              height: { xs: 180, sm: 260 },
              borderRadius: 3,
              objectFit: "cover",
              mb: 3,
            }}
          />

          <Typography
            variant="h4"
            gutterBottom
            sx={{
              fontWeight: "bold",
              color: isDark ? "#90caf9" : "#1976d2",
              textAlign: "center",
            }}
          >
            About RBS
          </Typography>

          <Typography variant="body1" paragraph sx={{ color: theme.palette.text.primary }}>
            <b>RBS (Reliable Business Solutions)</b> is a technology-driven company dedicated to
            delivering innovative IT service automation and digital transformation solutions.
            Our mission is to help organizations streamline operations, enhance service delivery,
            and achieve excellence through automation and modern web technologies.
          </Typography>

          <Typography variant="body1" paragraph sx={{ color: theme.palette.text.primary }}>
            The <b>RBS Automated IT Service Management System</b> integrates{" "}
            <b>ServiceNow</b> with a <b>React (frontend)</b> and <b>Node.js (Express backend)</b>{" "}
            application for seamless incident management, connecting a modern UI with ServiceNow’s
            enterprise capabilities.
          </Typography>

          <Typography
            variant="h6"
            sx={{ mt: 3, mb: 1, color: isDark ? "#90caf9" : "#1565c0" }}
          >
            At RBS, we focus on:
          </Typography>

          <List>
            {[
              "Automation – Streamlining IT workflows using ServiceNow Flows and Workflows.",
              "Integration – Enabling smooth communication between ServiceNow and custom apps.",
              "Security – Implementing OAuth 2.0 and environment-based credentials.",
              "User Experience – Designing a responsive interface with Material UI themes.",
              "Scalability – Modular React and Node.js architecture for maintainability.",
            ].map((text, index) => (
              <ListItem key={index} sx={{ py: 0 }}>
                <ListItemText
                  primary={text}
                  primaryTypographyProps={{
                    color: theme.palette.text.primary,
                    fontSize: "1rem",
                  }}
                />
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 3 }} />

          <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
            This project exemplifies our commitment to innovation, usability, and performance —
            transforming traditional IT service management into an automated, secure, and
            user-friendly digital solution.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
