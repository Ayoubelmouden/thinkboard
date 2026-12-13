// pages/AddNotePage.jsx : créer une nouvelle note
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import NoteForm from "../components/NoteForm";
import { createNote } from "../services/api";

function AddNotePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (noteData) => {
    try {
      setLoading(true);
      await createNote(noteData);
      navigate("/"); // retour à la liste
    } catch (err) {
      setError("Impossible d'enregistrer la note.");
      setLoading(false);
    }
  };

  return (
    <>
      <NoteForm
        heading="Add a New Note"
        submitLabel="Save Note"
        loading={loading}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/")}
      />
      {error && <p className="message error">{error}</p>}
    </>
  );
}

export default AddNotePage;
