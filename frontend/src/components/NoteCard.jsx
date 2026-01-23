import { PenSquareIcon, Trash2Icon } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';
import { formatDate } from '../lib/utils';
import { useNoteStore } from '../store/useNoteStore';
import ReactMarkdown from 'react-markdown';
import rehypeSanitize from 'rehype-sanitize';

const NoteCard = ({ note }) => {
    const { deleteNote } = useNoteStore();

    const handleDelete = (e, id) =>{
        e.preventDefault();     // to prevent navigating to details page on click

        if(!window.confirm("Are you sure you want to delete this note?")) return;
        deleteNote(id);
    }


    return (
        <Link to={`/note/${note._id}`} className='card bg-base-100 hover:shadow-lg transition-all duration-200 
      border-t-4 border-solid border-[#00FF9D] overflow-hidden group'>
            <div className='card-body p-6'>
                <h3 className='card-title text-base-content font-bold truncate group-hover:text-primary transition-colors'>{note.title}</h3>
                <div className='text-base-content/70 line-clamp-3 text-sm prose prose-sm max-w-none'>
                    <ReactMarkdown rehypePlugins={[rehypeSanitize]}>
                        {note.content}
                    </ReactMarkdown>
                </div>

                <div className='card-actions justify-between items-center mt-4 pt-4 border-t border-base-content/5'>
                    <span className='text-small text-base-content/60'>
                        {formatDate(new Date(note.createdAt))}
                    </span>
                    <div className='flex items-center gap-1'>
                        <PenSquareIcon className='size-4' />
                        <button className='btn btn-ghost btn-xs text-error' onClick={(e) => {handleDelete(e, note._id)}}>
                            <Trash2Icon className='size-4' />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default NoteCard
