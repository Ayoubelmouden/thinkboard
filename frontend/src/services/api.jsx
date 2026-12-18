// services/api.jsx
import axios from "axios";

const api = axios.create({
  baseURL: "https://thinkboard-kow5.onrender.com/api",
});

// Le backend répond { data: ... } : on retourne directement le contenu utile.

export const getNotes = async () => {
  const res = await api.get("/notes");
  return res.data.data;
};

export const getNoteById = async (id) => {
  const res = await api.get(`/notes/${id}`);
  return res.data.data;
};

export const createNote = async (note) => {
  const res = await api.post("/notes", note);
  return res.data.data;
};

export const updateNote = async (id, note) => {
  const res = await api.put(`/notes/${id}`, note);
  return res.data.data;
};

export const deleteNote = async (id) => {
  const res = await api.delete(`/notes/${id}`);
  return res.data;
};