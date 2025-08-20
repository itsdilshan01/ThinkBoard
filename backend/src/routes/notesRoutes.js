import express from 'express';
import { createNote, deleteNote, getAllNotes, updateNote, getNoteById } from '../controllers/noteController.js'

const router = express.Router();

router.get('/', getAllNotes);

router.get('/:id', getNoteById); 

router.post('/', createNote);

router.put('/:id', updateNote);

router.delete('/:id', deleteNote);

export default router;



/*app.get('/api/notes', (req,res)=>{
    res.status(200).send("Hello from the Notes API");
})

app.post('/api/notes', (req,res)=>{
    res.status(201).json({
        message: "Note created successfully"
    });
})
app.put('/api/notes/:id', (req,res)=>{
    //const noteId = req.params.id;
    res.status(200).json({
        message: `Note with ID ${noteId} updated successfully`
    });
})
app.delete('/api/notes/:id', (req,res)=>{
    //const noteId = req.params.id;
    res.status(200).json({
        message: `Note with ID ${noteId} deleted successfully`
    });
})*/
