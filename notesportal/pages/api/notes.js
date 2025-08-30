let notes = [];

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(notes);
  } else if (req.method === "POST") {
    const { title, url } = req.body;
    notes.push({ title, url });
    res.status(201).json({ message: "Note saved!" });
  }
}
