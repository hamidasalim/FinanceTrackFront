import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, TextField, Button, Typography, MenuItem, Box } from "@mui/material";
import axios from "../api/axios";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "EMPLOYEE",
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/auth/register", form); // backend expects username, password, role
      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      alert("Error registering user");
      console.error(err);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Typography variant="h5" align="center" gutterBottom>
        Register
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Username"
          name="username"
          fullWidth
          margin="normal"
          value={form.username}
          onChange={handleChange}
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          fullWidth
          margin="normal"
          value={form.password}
          onChange={handleChange}
        />
        <TextField
          select
          label="Role"
          name="role"
          fullWidth
          margin="normal"
          value={form.role}
          onChange={handleChange}
        >
          <MenuItem value="ADMIN">ADMIN</MenuItem>
          <MenuItem value="MANAGER">MANAGER</MenuItem>
          <MenuItem value="EMPLOYEE">EMPLOYEE</MenuItem>
        </TextField>
        <Button fullWidth variant="contained" type="submit" sx={{ mt: 2 }}>
          Register
        </Button>
      </form>

      {/* Login section */}
      <Box sx={{ textAlign: "center", mt: 3 }}>
        <Typography variant="body2" color="text.secondary">
          Already have an account?
        </Typography>
        <Button
          variant="text"
          onClick={() => navigate("/login")}
          sx={{ mt: 1 }}
        >
          Login
        </Button>
      </Box>
    </Container>
  );
}
