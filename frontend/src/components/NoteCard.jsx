// components/NoteCard.jsx
import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import { formatDate } from "../utils/formatDate";
import "./NoteCard.css";

function NoteCard({ note, onDelete }) {
  return (
    <article className="note-card">
      <h3 className="note-title">{note.title}</h3>
      <p className="note-content">{note.content}</p>

      <div className="note-footer">
        <span className="note-date">{formatDate(note.createdAt)}</span>

        <div className="note-actions">
          <Link to={`/edit/${note._id}`} className="btn btn-edit">
            <Pencil size={13} />
            Edit
          </Link>

          <button className="btn btn-delete" onClick={() => onDelete(note._id)}>
            <Trash2 size={13} />
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default NoteCard;
