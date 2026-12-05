import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { api } from "../api/client";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface User {
  id: string;
  name: string;
  email: string;
}

interface UserForm {
  name: string;
  email: string;
  password: string;
}

const Home: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState<UserForm>({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const { logout } = useAuth();

  const fetchUsers = async () => {
    const res = await api.get("");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("", form);
    setForm({ name: "", email: "", password: "" });
    fetchUsers();
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/${id}`);
    fetchUsers();
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Container maxWidth="sm">
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mt: 4, mb: 2 }}
      >
        <Typography variant="h4">Usuários</Typography>
        <Button variant="outlined" color="secondary" onClick={handleLogout}>
          Sair
        </Button>
      </Box>
      <Paper sx={{ p: 2, mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Novo Usuário
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Nome"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Senha"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
            inputProps={{ minLength: 6 }}
            helperText="A senha deve ter no mínimo 6 caracteres"
          />
          <Button type="submit" variant="contained" color="primary">
            Salvar
          </Button>
        </form>
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Lista de Usuários
        </Typography>
        {users.map((user) => (
          <Box
            key={user.email}
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={2}
          >
            <Box>
              <Typography>{user.name}</Typography>
              <Typography color="text.secondary">{user.email}</Typography>
            </Box>
            <Box>
              <IconButton
                color="primary"
                onClick={() => navigate(`/edit/${user.id}`)}
              >
                <EditIcon />
              </IconButton>
              <IconButton color="error" onClick={() => handleDelete(user.id)}>
                <DeleteIcon />
              </IconButton>
            </Box>
          </Box>
        ))}
      </Paper>
    </Container>
  );
};

export default Home;
