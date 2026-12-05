import React, { useEffect, useState } from "react";
import { Container, Typography, Paper, TextField, Button } from "@mui/material";
import { api } from "../api/client";
import { useNavigate, useParams } from "react-router-dom";

interface UserForm {
  name: string;
  email: string;
  password: string;
}

const EditUser: React.FC = () => {
  const { id } = useParams();
  const [form, setForm] = useState<UserForm>({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const res = await api.get(`/${id}`);
      setForm({ name: res.data.name, email: res.data.email, password: "" });
    };
    fetchUser();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.put(`/${id}`, form);
    navigate("/");
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" sx={{ mt: 4, mb: 2 }}>
        Editar Usuário
      </Typography>
      <Paper sx={{ p: 2 }}>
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
            helperText="Obrigatório para salvar (mínimo 6 caracteres)"
          />
          <Button type="submit" variant="contained" color="primary">
            Salvar
          </Button>
        </form>
      </Paper>
    </Container>
  );
};

export default EditUser;
