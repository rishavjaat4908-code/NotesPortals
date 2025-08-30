import { useState } from "react";

export default function Upload() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, url }),
    });
    window.location.href = "/";
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Upload Note</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          placeholder="Note URL (e.g. Google Drive, Pastebin)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <button type="submit">Save</button>
      </form>
      <a href="/">Back</a>
    </div>
  );
}
