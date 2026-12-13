// components/NoteForm.jsx
// Formulaire partagé : utilisé pour ajouter ET pour modifier une note.
import { useState } from "react";
import { formatDate } from "../utils/formatDate";
import "./NoteForm.css";

function NoteForm({
  heading,            // "Add a New Note" ou "Update Note"
  submitLabel,        // "Save Note" ou "Update Note"
  initialNote,        // la note à modifier (vide en création)
  loading,            // true pendant l'envoi
  onSubmit,
  onCancel,
}) {
  const [title, setTitle] = useState(initialNote?.title || "");
  const [content, setContent] = useState(initialNote?.content || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), content: content.trim() });
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>{heading}</h2>
        {initialNote && (
          <span className="last-updated">
            Last updated: {formatDate(initialNote.updatedAt)}
          </span>
        )}
      </div>

      <label htmlFor="title">Title</label>
      <input
        id="title"
        type="text"
        placeholder="Enter note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <label htmlFor="content">Content</label>
      <textarea
        id="content"
        rows="8"
        placeholder="Write your note here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div className="form-actions">
        <button type="button" className="btn btn-cancel" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default NoteForm;
