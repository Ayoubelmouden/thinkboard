// App.jsx : la barre de navigation + les routes
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import NotesPage from "./pages/NotesPage";
import AddNotePage from "./pages/AddNotePage";
import EditNotePage from "./pages/EditNotePage";

function App() {
  return (
    <>
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<NotesPage />} />
          <Route path="/add" element={<AddNotePage />} />
          <Route path="/edit/:id" element={<EditNotePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
