import { useEffect, useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetch("/api/notes")
      .then(res => res.json())
      .then(data => setNotes(data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>📒 Shared Notes</h1>
      <a href="/upload">Upload a Note</a>
      <ul>
        {notes.map((note, i) => (
          <li key={i}>
            <a href={note.url} target="_blank" rel="noreferrer">{note.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
