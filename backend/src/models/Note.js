import mongoose from "mongoose";

// as first step, we need to create a schema for our note
// as second step, we need to create a model for our note

const noteSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    }
},
    {
        timestamps:true // this will add createdAt and updatedAt fields automatically
    }
); 

const Note = mongoose.model("Note", noteSchema); // create a model from the schema

export default Note; // export the model so we can use it in other files