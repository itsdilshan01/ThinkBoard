import express from 'express'; 
import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js';
import cors from 'cors';

dotenv.config(); // Load environment variables from .env file

//console.log(process.env.MONGO_URI); // Log the MongoDB URI to verify it's loaded correctly

const app = express();


const PORT = process.env.PORT || 5001;


//connectDB(); // Connect to MongoDB

app.use(cors({
    origin:"http://localhost:5173"
})); // Enable CORS for all routes

app.use(express.json()); // Middleware to parse JSON request bodies
// Middleware to log incoming requests
// This middleware logs the request method and URL for debugging purposes


app.use(rateLimiter); // Apply rate limiting middleware



/*app.use((req,res, next) =>{
    console.log(`Request Method: ${req.method}, Request URL: ${req.url}`); // Log incoming requests
    next(); // Call the next middleware or route handler
})*/




app.use("/api/notes", notesRoutes);

/*app.use("/api/product", productRoutes);
app.use("/api/posts", postRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/email', emailRoutes);

if your develop some other routes, you can add them here!

*/

connectDB().then(()=>{
    app.listen(PORT, ()=>{
        console.log('Server is started on PORT:', PORT);
    })
});
/*app.listen(PORT, () => {
    console.log('Server is running on PORT:', PORT);
});*/

// mongodb+srv://vimukthidilshan574:ulyuncmeBFmF85aD@cluster0.dabev5n.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0