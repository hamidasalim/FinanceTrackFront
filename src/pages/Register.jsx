import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, TextField, Button, Typography, MenuItem, Box } from "@mui/material";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ username: "", password: "", role: "EMPLOYEE" });
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form); // ✅ Use AuthContext register
      toast.success("Registration successful! You can now login.");
      navigate("/login");
    } catch (error) {
      // ✅ This will correctly read backend error
      toast.error(error.message || "Registration failed");
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 10, p: 4, borderRadius: 3, boxShadow: 3, backgroundColor: "white" }}>
        <Typography variant="h5" align="center" gutterBottom>
          Register
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField fullWidth margin="normal" label="Username" name="username" value={form.username} onChange={handleChange} required />
          <TextField fullWidth margin="normal" label="Password" type="password" name="password" value={form.password} onChange={handleChange} required />
          <TextField fullWidth select margin="normal" label="Role" name="role" value={form.role} onChange={handleChange}>
            <MenuItem value="ADMIN">Admin</MenuItem>
            <MenuItem value="EMPLOYEE">Employee</MenuItem>
            <MenuItem value="MANAGER">Manager</MenuItem>
          </TextField>
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2, borderRadius: 2 }}>
            Register
          </Button>
        </form>
        <Typography variant="body2" align="center" sx={{ mt: 2 }}>
          Already have an account? <Button onClick={() => navigate("/login")}>Login</Button>
        </Typography>
      </Box>
    </Container>
  );
}
