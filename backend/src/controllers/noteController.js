import { get } from 'mongoose';
import Note from '../models/Note.js' // Import the Note model


export async function getAllNotes (_ ,res){
    try {
        const notes = await Note.find().sort({createdAt:-1}); // Fetch all notes from the database and sort them by creation date in descending order (if you need to sort data by old to newest the you can use {createdAt:1})
        res.status(200).json(notes); // Send the notes as a JSON response
    } catch (error) {
        console.error("Error fetching notes:", error); // Log the error for debugging
        res.status(500).send({message:"Error while fetching notes", error: error.message}); // Handle errors
    }
}

export async function getNoteById(req, res) {
    try {
        const getNote = await Note.findById(req.params.id); // Find the note by ID

        if(!getNote) return res.status(404).send({message:"Note not found!"}); // Handle case where note is not found
        res.status(200).json(getNote); // Send the found note as a JSON response
    } catch (error) {
        res.status(500).send({message:"Error while fetching note", error: error.message}); // Handle errors
        console.error("Error fetching note:", error); // Log the error for debugging
    }
}

export async function createNote (req,res){
    try {
        const {title, content} = req.body // Destructure title and content from the request body
        const newNote = new Note({title, content}) // Create a new Note instance with the provided title and content

        const savedNote = await newNote.save(); // Save the new note to the database
        res.status(201).json(savedNote); // Send success response with the created note
    } catch (error) {
        console.error("Error creating note:", error); // Log the error for debugging
        res.status(500).send({message:"Error while creating note", error: error.message}); // Handle errors
    }
}


export async function updateNote(req,res){
    try {
        const {title, content} = req.body; // Destructure title and content from the request body
        const updatedNote = await Note.findByIdAndUpdate(req.params.id,{title, content}, {new:true}); // Update the note by ID and return the updated document

        // if(!updatedNote) return res.status(404).send({message:"Note not found!"}) // Handle case where note is not found
        // Note: The above line is commented out to avoid errors in the current context

        if(!updatedNote) return res.status(404).send({message:"Note not found!"}); // Handle case where note is not found


        res.status(200).json(updatedNote); // Send success response
    } catch (error) {
        console.error("Error updating note:", error); // Log the error for debugging
        res.status(500).send({message:"Error while updating note", error: error.message}); // Handle errors
    }
}


export async function deleteNote(req,res){
    try {
        const {title,content} = req.body; // Destructure title and content from the request body
        const deletedNote = await Note.findByIdAndDelete(req.params.id); // Delete the note by ID

        if(!deleteNote) return res.status(404).send({message:"Note not found!"}); // Handle case where note is not found
        res.status(200).json({message:"Note deleted successfully!"}); // Send success response
    } catch (error) {
        res.status(500).send({message:"Error while deleting note", error: error.message}); // Handle errors
        console.error("Error deleting note:", error); // Log the error for debugging
    }
}