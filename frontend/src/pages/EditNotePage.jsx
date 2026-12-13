// pages/EditNotePage.jsx : modifier une note existante
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import NoteForm from "../components/NoteForm";
import { getNoteById, updateNote } from "../services/api";

function EditNotePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Charger la note à modifier
  useEffect(() => {
    const loadNote = async () => {
      try {
        const data = await getNoteById(id);
        setNote(data);
      } catch (err) {
        setError("Note introuvable.");
      } finally {
        setLoading(false);
      }
    };

    loadNote();
  }, [id]);

  const handleSubmit = async (noteData) => {
    try {
      setSaving(true);
      await updateNote(id, noteData);
      navigate("/");
    } catch (err) {
      setError("Impossible de modifier la note.");
      setSaving(false);
    }
  };

  if (loading) return <p className="message">Loading...</p>;
  if (!note) return <p className="message error">{error}</p>;

  return (
    <>
      <NoteForm
        heading="Update Note"
        submitLabel="Update Note"
        initialNote={note}
        loading={saving}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/")}
      />
      {error && <p className="message error">{error}</p>}
    </>
  );
}

export default EditNotePage;
