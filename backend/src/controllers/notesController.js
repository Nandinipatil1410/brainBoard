import Note from '../models/Note.js'


export async function getAllNotes(req, res, next) {
    try {
        const notes = await Note.find({ user: req.user._id }).sort({createdAt:-1}); // newest first
        res.status(200).json(notes);
    } catch (error) {
        next(error);
    }
};

export async function getNoteById(req, res, next) {
    try {  
        const note = await Note.findById(req.params.id);
        if(!note) {
            res.status(404);
            throw new Error("Note not found");
        }

        if (note.user.toString() !== req.user._id.toString()) {
            res.status(403); // Forbidden
            throw new Error("User not authorized to access this note");
        }

        res.status(200).json(note);
    } catch (error) {
        next(error);
    }
};

export async function createNote(req, res, next) {
    try {
        const { title, content } = req.body
        const note = new Note({ 
            title, 
            content,
            user: req.user._id 
        })

        const savedNote = await note.save()
        res.status(201).json(savedNote)
    } catch (error) {
        next(error);
    }
};

export async function updateNote(req, res, next) {
    try {
        const { title, content } = req.body
        const note = await Note.findById(req.params.id);

        if (!note) {
            res.status(404);
            throw new Error("Note not found");
        }

        // Check if user owns the note
        if (note.user.toString() !== req.user._id.toString()) {
            res.status(403);
            throw new Error("User not authorized to update this note");
        }

        note.title = title || note.title;
        note.content = content || note.content;

        const updatedNote = await note.save();

        res.status(200).json(updatedNote);
    } catch (error) {
        next(error);
    }
};

export async function deleteNote(req, res, next) {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            res.status(404);
            throw new Error("Note not found");
        }

        // Check if user owns the note
        if (note.user.toString() !== req.user._id.toString()) {
            res.status(403);
            throw new Error("User not authorized to delete this note");
        }

        await Note.findByIdAndDelete(req.params.id);
            
        res.json({ message: "Note deleted successfully!"})
        
    } catch (error) {
        next(error);
    }
};