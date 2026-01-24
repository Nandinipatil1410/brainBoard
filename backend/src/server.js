import express from 'express'
import cors from "cors";
import dotenv from "dotenv"
import path from 'path'

import notesRoutes from './routes/notesRoutes.js'
import authRoutes from './routes/authRoutes.js'
import { connectDB } from './config/db.js';
import rateLimter from './middleware/rateLimiter.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';

dotenv.config()

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

// middleware -> it is a function that runs between request & response
// popular use case is authentication

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        // allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));
app.use(express.json());    // this middleware will parse JSON bodies: req.body
// app.use(rateLimter);

// our simple custom middleware
// app.use((req, res, next)=>{
//     console.log(`Req method is ${req.method} & req url is ${req.url}`);
//     next();
// });

app.use("/api/notes", notesRoutes);
app.use("/api/auth", authRoutes);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"))
    })
}

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// what is an endpoint
// an endpoint is a combination of a URL + HTTP method that lets the client interact with a specific
// resource

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on PORT:", PORT)
    })
});
