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
  DialogActions,
  TextField,
} from "@mui/material";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [openCreate, setOpenCreate] = useState(false);
  const [openUpdate, setOpenUpdate] = useState(false);
  const [newDept, setNewDept] = useState({ name: "", yearlyBudget: "" });
  const [selectedDept, setSelectedDept] = useState(null);

  const fetchDepartments = async () => {
    try {
      const res = await api.get("/departments");
      setDepartments(res.data);
    } catch (err) {
      console.error("Error fetching departments", err);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  // ---------- Create ----------
  const handleOpenCreate = () => setOpenCreate(true);
  const handleCloseCreate = () => setOpenCreate(false);

  const handleCreateChange = (e) =>
    setNewDept({ ...newDept, [e.target.name]: e.target.value });

  const handleCreateSubmit = async () => {
    try {
      await api.post("/departments", {
        ...newDept,
        yearlyBudget: parseFloat(newDept.yearlyBudget),
      });
      setNewDept({ name: "", yearlyBudget: "" });
      handleCloseCreate();
      fetchDepartments();
    } catch (err) {
      console.error("Error creating department", err);
    }
  };

  // ---------- Update ----------
  const handleOpenUpdate = (dept) => {
    setSelectedDept(dept);
    setOpenUpdate(true);
  };
  const handleCloseUpdate = () => setOpenUpdate(false);

  const handleUpdateChange = (e) =>
    setSelectedDept({ ...selectedDept, [e.target.name]: e.target.value });

  const handleUpdateSubmit = async () => {
    try {
      await api.put(`/departments/${selectedDept.id}`, {
        ...selectedDept,
        yearlyBudget: parseFloat(selectedDept.yearlyBudget),
      });
      handleCloseUpdate();
      fetchDepartments();
    } catch (err) {
      console.error("Error updating department", err);
    }
  };

  // ---------- Delete ----------
const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this department?")) return;

  try {
    const token = localStorage.getItem("token"); // get JWT from localStorage
    await api.delete(`/departments/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`, // attach the JWT
      },
    });
    fetchDepartments();
  } catch (err) {
    console.error("Error deleting department", err);
    alert("You are not authorized to delete this department");
  }
};


  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Departments
      </Typography>

      <Button variant="contained" sx={{ mb: 3 }} onClick={handleOpenCreate}>
        Create Department
      </Button>

      {departments.map((dept) => (
        <Card key={dept.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{dept.name}</Typography>
            <Typography>
              Budget: {dept.yearlyBudget} | Spent: {dept.spentAmount}
            </Typography>
            <Button
              variant="outlined"
              sx={{ mr: 1, mt: 1 }}
              onClick={() => handleOpenUpdate(dept)}
            >
              Update
            </Button>
            <Button
              variant="outlined"
              color="error"
              sx={{ mt: 1 }}
              onClick={() => handleDelete(dept.id)}
            >
              Delete
            </Button>
          </CardContent>
        </Card>
      ))}

      {/* Create Department Dialog */}
      <Dialog open={openCreate} onClose={handleCloseCreate}>
        <DialogTitle>Create New Department</DialogTitle>
        <DialogContent>
          <TextField
            label="Name"
            name="name"
            fullWidth
            margin="normal"
            value={newDept.name}
            onChange={handleCreateChange}
          />
          <TextField
            label="Yearly Budget"
            name="yearlyBudget"
            type="number"
            fullWidth
            margin="normal"
            value={newDept.yearlyBudget}
            onChange={handleCreateChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseCreate}>Cancel</Button>
          <Button variant="contained" onClick={handleCreateSubmit}>
            Create
          </Button>
        </DialogActions>
      </Dialog>

      {/* Update Department Dialog */}
      {selectedDept && (
        <Dialog open={openUpdate} onClose={handleCloseUpdate}>
          <DialogTitle>Update Department</DialogTitle>
          <DialogContent>
            <TextField
              label="Name"
              name="name"
              fullWidth
              margin="normal"
              value={selectedDept.name}
              onChange={handleUpdateChange}
            />
            <TextField
              label="Yearly Budget"
              name="yearlyBudget"
              type="number"
              fullWidth
              margin="normal"
              value={selectedDept.yearlyBudget}
              onChange={handleUpdateChange}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseUpdate}>Cancel</Button>
            <Button variant="contained" onClick={handleUpdateSubmit}>
              Update
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Container>
  );
}
