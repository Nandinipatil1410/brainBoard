import express from 'express' 
import cors from "cors";
import dotenv from "dotenv"

import notesRoutes from './routes/notesRoutes.js'
import { connectDB } from './config/db.js';
import rateLimter from './middleware/rateLimiter.js';

dotenv.config()

const app = express();
const PORT = process.env.PORT || 5001;  

// middleware -> it is a function that runs between request & response
// popular use case is authentication

app.use(cors({
    origin: "http://localhost:5173",
}));
app.use(express.json());    // this middleware will parse JSON bodies: req.body
app.use(rateLimter);

// our simple custom middleware
// app.use((req, res, next)=>{
    //     console.log(`Req method is ${req.method} & req url is ${req.url}`);
    //     next();
    // });
    
app.use("/api/notes", notesRoutes); 

// what is an endpoint
// an endpoint is a combination of a URL + HTTP method that lets the client interact with a specific
// resource

connectDB().then(()=>{
    app.listen(PORT, ()=>{
        console.log("Server started on PORT:", PORT)
    })
});
