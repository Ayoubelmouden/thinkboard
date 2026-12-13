// models/Note.js
const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Le titre est obligatoire"],
      trim: true,
      maxlength: 150,
    },
    content: {
      type: String,
      default: "",
    },
  },
  { timestamps: true } // ajoute createdAt et updatedAt
);

module.exports = mongoose.model("Note", noteSchema);