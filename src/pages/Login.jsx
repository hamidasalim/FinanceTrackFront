import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  CircularProgress,
  Paper,
} from "@mui/material";
import { toast } from "react-toastify";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      toast.success("✅ Login successful!");
      navigate("/home");
    } catch (err) {
      toast.error(`❌ ${err.message}`);

    } finally {
      setLoading(false);
    }
  };

  // 👇 Demo credentials (example users)
  const demoAccounts = [
    { role: "Admin", username: "jslim", password: "Password123!" },
    { role: "Manager", username: "manager_demo", password: "manager123" },
    { role: "Employee", username: "employee_demo", password: "employee123" },
  ];

  const handleFillCredentials = (username, password) => {
    setForm({ username, password });
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Typography variant="h5" align="center" gutterBottom>
        Login
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Username"
          name="username"
          fullWidth
          margin="normal"
          value={form.username}
          onChange={handleChange}
          disabled={loading}
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          fullWidth
          margin="normal"
          value={form.password}
          onChange={handleChange}
          disabled={loading}
        />

        <Button
          fullWidth
          variant="contained"
          type="submit"
          sx={{ mt: 2 }}
          disabled={loading}
        >
          {loading ? (
            <>
              <CircularProgress size={22} sx={{ color: "white", mr: 1 }} />
              Logging in...
            </>
          ) : (
            "Login"
          )}
        </Button>
      </form>

      {/* 💡 Demo Credentials Section */}
      <Paper
        elevation={2}
        sx={{
          mt: 4,
          p: 2,
          borderRadius: 2,
          backgroundColor: "#f9f9f9",
        }}
      >
        <Typography variant="subtitle1" gutterBottom align="center">
          Demo Accounts
        </Typography>
        {demoAccounts.map((acc, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1,
            }}
          >
            <Box>
              <Typography variant="body2">
                <strong>{acc.role}</strong>
              </Typography>
              <Typography variant="caption">
                {acc.username} / {acc.password}
              </Typography>
            </Box>
            <Button
              variant="outlined"
              size="small"
              onClick={() => handleFillCredentials(acc.username, acc.password)}
              disabled={loading}
            >
              Use
            </Button>
          </Box>
        ))}
      </Paper>

      {/* Register section */}
      <Box sx={{ textAlign: "center", mt: 3 }}>
        <Typography variant="body2" color="text.secondary">
          Don’t have an account?
        </Typography>
        <Button
          variant="text"
          onClick={() => navigate("/register")}
          sx={{ mt: 1 }}
          disabled={loading}
        >
          Register
        </Button>
      </Box>
    </Container>
  );
}
