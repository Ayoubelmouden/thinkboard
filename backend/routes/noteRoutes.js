const express=require("express");

const Route=express.Router();
const {getAllNotes,createNote,deleteNote,updateNote,getNote}=require("../controllers/notesControllers")
Route.get("/",getAllNotes);
Route.get("/:id",getNote);
Route.post("/",createNote);
Route.put("/:id",updateNote);
Route.delete("/:id",deleteNote);
module.exports=Route;
