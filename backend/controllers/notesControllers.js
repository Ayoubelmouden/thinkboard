const Note = require("../models/Note");
const getAllNotes = async (req, res) => {
  try {
    const getAllNotes = await Note.find();
    res.status(200).json({
      data: getAllNotes,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
const getNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    res.status(200).json({
      data: note,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "All filds required" });
    }
    const newNote = await Note.create({
      title,
      content,
    });

    res
      .status(201)
      .json({ message: "Note created successfully", data: newNote });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const { id } = req.params;

    const updatedNote = await Note.findByIdAndUpdate(
      id,
      { title, content },                      // 2e argument : les données à modifier
   );

    if (!updatedNote)
      return res.status(404).json({ message: "Note Introuvable" });

    return res
      .status(200)
      .json({ message: "Note updated successfully", data: updatedNote });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const deleteNote = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedNote = await Note.findByIdAndDelete(id);
    if (!deletedNote)
      return res.status(404).json({ message: "Note Introuvable" });
    res.status(200).json({ message: "Note deleted successufully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { getAllNotes, createNote ,updateNote,deleteNote,getNote};
