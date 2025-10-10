import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  MenuItem,
  DialogActions,
} from "@mui/material";

const ExpenseCategory = {
  TRAVEL: "TRAVEL",
  SOFTWARE: "SOFTWARE",
  OFFICE_SUPPLIES: "OFFICE_SUPPLIES",
  MEALS: "MEALS",
  ADVERTISING: "ADVERTISING",
  OTHER: "OTHER",
};

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [departments, setDepartments] = useState([]); // ✅ NEW
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    amount: "",
    category: "",
    departmentId: "",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchExpenses();
    fetchDepartments(); // ✅ Fetch departments on mount
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await api.get("/expenses");
      setExpenses(res.data);
    } catch (err) {
      console.error("Error fetching expenses:", err);
    }
  };

  // ✅ Fetch departments list
  const fetchDepartments = async () => {
    try {
      const res = await api.get("/departments");
      setDepartments(res.data);
    } catch (err) {
      console.error("Error fetching departments:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) return;
    try {
      await api.delete(`/expenses/${id}`);
      fetchExpenses();
    } catch (err) {
      console.error("Error deleting expense", err);
    }
  };

  const handleOpenForm = (expense = null) => {
    if (expense) {
      setForm({
        title: expense.title,
        description: expense.description,
        amount: expense.amount,
        category: expense.category,
        departmentId: expense.department?.id || "",
      });
      setEditingId(expense.id);
    } else {
      setForm({
        title: "",
        description: "",
        amount: "",
        category: "",
        departmentId: "",
      });
      setEditingId(null);
    }
    setOpen(true);
  };

  const handleCloseForm = () => setOpen(false);

  const handleSubmit = async () => {
    try {
      const payload = {
        ...form,
        amount: parseFloat(form.amount),
        departmentId: parseInt(form.departmentId, 10),
      };

      if (editingId) {
        await api.put(`/expenses/${editingId}`, payload);
      } else {
        await api.post("/expenses/submit", payload);
      }

      fetchExpenses();
      handleCloseForm();
    } catch (err) {
      console.error("Error saving expense", err);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Expenses
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={() => handleOpenForm()}
      >
        Create Expense
      </Button>

      {expenses.map((e) => (
        <Card key={e.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{e.title}</Typography>
            <Typography>Amount: {e.amount}</Typography>
            <Typography>Status: {e.status}</Typography>
            <Button
              sx={{ mr: 1 }}
              size="small"
              onClick={() => handleOpenForm(e)}
              disabled={e.status !== "PENDING"}
            >
              Update
            </Button>
            <Button
              size="small"
              color="error"
              onClick={() => handleDelete(e.id)}
            >
              Delete
            </Button>
          </CardContent>
        </Card>
      ))}

      {/* Modal Form */}
      <Dialog open={open} onClose={handleCloseForm}>
        <DialogTitle>
          {editingId ? "Update Expense" : "Create Expense"}
        </DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Title"
            fullWidth
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Amount"
            type="number"
            fullWidth
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <TextField
            margin="dense"
            label="Category"
            select
            fullWidth
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {Object.values(ExpenseCategory).map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </TextField>

          {/* ✅ Department dropdown */}
          <TextField
            margin="dense"
            label="Department"
            select
            fullWidth
            value={form.departmentId}
            onChange={(e) => setForm({ ...form, departmentId: e.target.value })}
          >
            <MenuItem value="">Select Department</MenuItem>
            {departments.map((dept) => (
              <MenuItem key={dept.id} value={dept.id}>
                {dept.name}
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleCloseForm}>Cancel</Button>
          <Button onClick={handleSubmit}>
            {editingId ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
