import React, { useEffect, useState, useRef } from 'react'
import { useNavigate, useParams, Link } from "react-router"
import api from '../lib/axios.js'
import toast from 'react-hot-toast'
import { ArrowLeftIcon, LoaderIcon, Trash2Icon, Eye, PenLine } from "lucide-react";
import { useNoteStore } from '../store/useNoteStore';
import MarkdownToolbar from '../components/MarkdownToolbar';
import ReactMarkdown from 'react-markdown';
import rehypeSanitize from 'rehype-sanitize';


const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const textareaRef = useRef(null);

  const { updateNote, deleteNote } = useNoteStore();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data)
      } catch (error) {
        if (error.response?.status == 429) {
          toast.error("Slow down! You are opening notes too frequently", {
            duration: 4000,
            icon: "💀"
          })
        }
        else {
          toast.error("Failed to fetch the note :(");
          console.log("Error in fetching the note", error);
        }

      } finally {
        setLoading(false);
      }
    }

    fetchNote();
  }, [id]);


  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    deleteNote(id, navigate);
  };

  const handleSave = async () => { 
    if(!note.title.trim() || !note.content.trim()){
      toast.error("Please add both title and content");
      return;
    }

    setSaving(true);
    await updateNote(id, note, navigate);
    setSaving(false);
  }


  if (loading) {
    return (
      <div className='min-h-screen bg-base-200 flex items-center justify-center'>
        <LoaderIcon className='animate-spin size-10' />
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-base-200'>
      <div className="container mx-auto px-4 py-8">
        <div className='max-w-3xl mx-auto'>
          <div className='flex items-center justify-between mb-6'>
            <Link to='/' className='btn btn-ghost'>
              <ArrowLeftIcon className='h-5 w-5' />
              Back to Notes
            </Link>
            <button onClick={handleDelete} className='btn btn-error btn-outline'>
              <Trash2Icon className='h-5 w-5' />
              Delete Note
            </button>
          </div>

          <div className='card bg-base-100 shadow-xl border border-base-content/5'>
            <div className="card-body p-4 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className='text-2xl font-bold font-mono text-primary'>Edit Note</h2>
                <div className="flex bg-base-300 p-1 rounded-lg">
                    <button 
                        onClick={() => setIsPreview(false)}
                        className={`btn btn-sm ${!isPreview ? 'btn-primary' : 'btn-ghost'}`}
                    >
                        <PenLine className="size-4 mr-2" />
                        Edit
                    </button>
                    <button 
                        onClick={() => setIsPreview(true)}
                        className={`btn btn-sm ${isPreview ? 'btn-primary' : 'btn-ghost'}`}
                    >
                        <Eye className="size-4 mr-2" />
                        Preview
                    </button>
                </div>
              </div>

              <div className='form-control mb-6'>
                <label className='label'>
                  <span className='label-text font-semibold uppercase tracking-wider text-xs opacity-60'>Title</span>
                </label>
                <input type="text"
                  placeholder='Note title'
                  className='input input-bordered h-14 text-lg font-medium bg-base-200/50'
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
              </div>

              <div className='form-control mb-6'>
                <label className='label'>
                  <span className='label-text font-semibold uppercase tracking-wider text-xs opacity-60'>Content</span>
                </label>

                {isPreview ? (
                    <div className="prose prose-sm md:prose-base max-w-none min-h-[300px] p-6 bg-base-200/30 rounded-lg border border-base-content/10 overflow-auto">
                        <ReactMarkdown rehypePlugins={[rehypeSanitize]}>
                            {note.content || "*No content to preview*"}
                        </ReactMarkdown>
                    </div>
                ) : (
                    <div className="flex flex-col">
                        <MarkdownToolbar 
                            textareaRef={textareaRef} 
                            content={note.content} 
                            setContent={(newContent) => setNote({ ...note, content: newContent })} 
                        />
                        <textarea
                            ref={textareaRef}
                            placeholder='Write your note here...'
                            className='textarea textarea-bordered h-[300px] text-base leading-relaxed p-6 rounded-t-none bg-base-200/50 focus:bg-base-100 transition-all font-mono'
                            value={note.content}
                            onChange={(e) => setNote({ ...note, content: e.target.value })}
                        />
                    </div>
                )}
              </div>

              <div className='card-actions justify-end mt-4'>
                <button className='btn btn-primary btn-wide shadow-lg' disabled={saving} onClick={handleSave}>
                  {saving ? (
                    <span className="loading loading-spinner loading-sm"></span>
                  ) : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NoteDetailPage
