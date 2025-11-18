import {
  Stack,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  useTheme,
  InputAdornment,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthProvider";
import axios from "axios";

export default function Home() {
  const { isLogged } = useContext(AuthContext);

  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [incidents, setIncidents] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingIncident, setEditingIncident] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    short_description: "",
    urgency: "",
    impact: "",
    state: "",
  });

  // FETCH INCIDENTS
  async function fetchIncidents() {
    try {
      const res = await axios.get("http://localhost:3001/api/incidents", {
        withCredentials: true,
      });

      const result = (res.data.result || []).map((inc) => ({
        sys_id: inc.sys_id,
        number: inc.number,
        short_description: inc.short_description,
        priority: inc.priority,
        state: inc.state,
      }));

      setIncidents(result);
    } catch (err) {
      console.error("Failed to fetch incidents:", err);
    }
  }

  useEffect(() => {
    if (isLogged) fetchIncidents();
  }, [isLogged]);

  // OPEN DIALOG
  const handleOpen = (incident = null) => {
    if (incident) {
      setEditingIncident(incident);
      setFormData({
        short_description: incident.short_description,
        urgency: incident.urgency || "2",
        impact: incident.impact || "2",
        state: incident.state || "1",
      });
    } else {
      setEditingIncident(null);
      setFormData({ short_description: "", urgency: "", impact: "", state: "" });
    }
    setOpenDialog(true);
  };

  const handleClose = () => setOpenDialog(false);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // SAVE INCIDENT
  const handleSave = async () => {
    try {
      if (editingIncident) {
        await axios.put(
          `http://localhost:3001/api/incidents/${editingIncident.sys_id}`,
          formData,
          { withCredentials: true }
        );
      } else {
        await axios.post("http://localhost:3001/api/incidents", formData, {
          withCredentials: true,
        });
      }
      handleClose();
      fetchIncidents();
    } catch (err) {
      console.error("Failed to save incident:", err);
    }
  };

  // DELETE INCIDENT
  const handleDelete = async (sys_id) => {
    try {
      await axios.delete(`http://localhost:3001/api/incidents/${sys_id}`, {
        withCredentials: true,
      });
      fetchIncidents();
    } catch (err) {
      console.error("Failed to delete incident:", err);
    }
  };

  // SEARCH FILTER
  const filteredIncidents = incidents.filter(
    (inc) =>
      (inc.number || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inc.short_description || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  // NOT LOGGED IN
  if (!isLogged)
    return (
      <Typography variant="h6" sx={{ mt: 3, color: isDark ? "#fff" : "#000" }}>
        <h1>Welcome to the Incident Management System</h1>
        <h3>Please log in to view incidents.</h3>
      </Typography>
    );

  const cardBg = isDark
    ? "linear-gradient(135deg, #1E1E2F, #2C2C3A)"
    : "linear-gradient(135deg, #E3F2FD, #F3E5F5)";

  const cardText = isDark ? "#E3F2FD" : "#212121";
  const titleColor = isDark ? "#82B1FF" : "#1565C0";

  return (
    <Stack spacing={3}>
      {/* HEADER */}
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: isDark ? "#BBDEFB" : "#283593",
            textShadow: isDark ? "0 0 10px #42A5F5" : "0 0 4px #9C27B0",
          }}
        >
          Incident Records
        </Typography>

        <Button
          variant="contained"
          sx={{
            background: isDark
              ? "linear-gradient(45deg, #2196F3, #9C27B0)"
              : "linear-gradient(45deg, #00BCD4, #8E24AA)",
            color: "#fff",
            fontWeight: 600,
            "&:hover": { transform: "scale(1.05)", transition: "0.3s" },
          }}
          onClick={() => handleOpen()}
        >
          Insert Incident
        </Button>
      </Stack>

      {/* SEARCH BAR */}
      <TextField
        placeholder="Search by Incident Number or Description..."
        variant="outlined"
        fullWidth
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
        sx={{
          background: isDark ? "#1E1E1E" : "#fff",
          borderRadius: 2,
        }}
      />

      {/* INCIDENT CARDS */}
      <Grid container spacing={3}>
        {filteredIncidents.map((inc) => (
          <Grid item key={inc.sys_id}>
            <Card
              sx={{
                width: 300,
                borderRadius: 3,
                background: cardBg,
                color: cardText,
                boxShadow: isDark
                  ? "0 4px 10px rgba(0,0,0,0.6)"
                  : "0 3px 8px rgba(0,0,0,0.2)",
                "&:hover": { transform: "scale(1.03)", transition: "0.3s" },
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ color: titleColor }}>
                  {inc.number}
                </Typography>

                <Typography variant="body2" sx={{ mt: 1 }}>
                  <b>Description:</b> {inc.short_description}
                </Typography>

                <Typography variant="body2" sx={{ mt: 1 }}>
                  <b>Priority:</b> {inc.priority}
                </Typography>

                <Typography variant="body2" sx={{ mt: 1 }}>
                  <b>State:</b> {inc.state}
                </Typography>

                <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                  <Button size="small" variant="contained" color="success" onClick={() => handleOpen(inc)}>
                    Edit
                  </Button>
                  <Button size="small" variant="contained" color="error" onClick={() => handleDelete(inc.sys_id)}>
                    Delete
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* DIALOG */}
      <Dialog open={openDialog} onClose={handleClose}>
        <DialogTitle>{editingIncident ? "Edit Incident" : "Create Incident"}</DialogTitle>

        <DialogContent
          sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1, backgroundColor: isDark ? "#121212" : "#fff" }}
        >
          <TextField label="Short Description" name="short_description" value={formData.short_description} onChange={handleChange} fullWidth />

          <TextField label="Urgency" name="urgency" value={formData.urgency} onChange={handleChange} fullWidth />

          <TextField label="Impact" name="impact" value={formData.impact} onChange={handleChange} fullWidth />

          <TextField label="State" name="state" value={formData.state} onChange={handleChange} fullWidth />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>

          <Button
            variant="contained"
            sx={{
              background: isDark
                ? "linear-gradient(45deg, #2196F3, #9C27B0)"
                : "linear-gradient(45deg, #00BCD4, #8E24AA)",
              color: "#fff",
            }}
            onClick={handleSave}
          >
            {editingIncident ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
