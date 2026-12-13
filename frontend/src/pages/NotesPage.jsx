// pages/NotesPage.jsx : liste des notes + recherche + suppression
import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import NoteCard from "../components/NoteCard";
import { getNotes, deleteNote } from "../services/api";
import "./NotesPage.css";

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Charger les notes au démarrage de la page
  useEffect(() => {
    const loadNotes = async () => {
      try {
        const data = await getNotes();
        setNotes(data);
      } catch (err) {
        setError( `Impossible de charger les notes. Vérifiez que le serveur est lancé: ${err}` );
      } finally {
        setLoading(false);
      }
    };

    loadNotes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this note?")) return;

    try {
      await deleteNote(id);
      setNotes((current) => current.filter((note) => note._id !== id));
    } catch (err) {
      alert("La suppression a échoué.",err);
    }
  };

  // Recherche dans le titre et le contenu
  const filteredNotes = notes.filter((note) => {
    const text = search.toLowerCase();
    return (
      note.title.toLowerCase().includes(text) ||
      note.content.toLowerCase().includes(text)
    );
  });

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>My Notes</h1>
          <p className="subtitle">Capture your ideas. Keep them close.</p>
        </div>

        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading && <p className="message">Loading...</p>}
      {error && <p className="message error">{error}</p>}

      {!loading && !error && filteredNotes.length === 0 && (
        <p className="message">No notes found.</p>
      )}

      <div className="notes-grid">
        {filteredNotes.map((note) => (
          <NoteCard key={note._id} note={note} onDelete={handleDelete} />
        ))}
      </div>
    </section>
  );
}

export default NotesPage;
