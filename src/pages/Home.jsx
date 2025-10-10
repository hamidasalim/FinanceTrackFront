// src/pages/Home.jsx
import { useEffect } from "react";
import { Typography, Container } from "@mui/material";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user, fetchCurrentUser } = useAuth();

  // Fetch current user on page load to ensure data is up-to-date
  useEffect(() => {
    if (!user) {
      fetchCurrentUser();
    }
  }, []); // only runs once on mount

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Welcome {user?.username || "Guest"}!
      </Typography>
      <Typography variant="h6">
        Your role is: {user?.role || "Not assigned"}
      </Typography>
    </Container>
  );
}
