import { ArrowLeftIcon, Eye, PenLine } from 'lucide-react';
import React, { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router';
import toast from "react-hot-toast"
import { useNoteStore } from '../store/useNoteStore';
import MarkdownToolbar from '../components/MarkdownToolbar';
import ReactMarkdown from 'react-markdown';
import rehypeSanitize from 'rehype-sanitize';

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPreview, setIsPreview] = useState(false);
  const { createNote, loading } = useNoteStore();
  const textareaRef = useRef(null);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error("All fields are required!");
      return
    }

    createNote({ title, content }, navigate);
  };

  return (
    <div className='min-h-screen bg-base-200'>
      
      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-3xl mx-auto'>
          <Link to={"/"} className='btn btn-ghost mb-6'>
            <ArrowLeftIcon className='size-5' />
            Back to Notes
          </Link>

          <div className='card bg-base-100 shadow-xl border border-base-content/5'>
            <div className='card-body p-4 md:p-8'>
              <div className="flex items-center justify-between mb-6">
                <h2 className='text-3xl font-bold font-mono text-primary'>Create New Note</h2>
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

              <form onSubmit={handleSubmit}>
                <div className='form-control mb-6'>
                  <label className='label'>
                    <span className='label-text font-semibold uppercase tracking-wider text-xs opacity-60'>Title</span>
                  </label>
                  <input type="text"
                    placeholder='Give your note a title...'
                    className='input input-bordered h-14 text-lg font-medium bg-base-200/50'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className='form-control mb-6'>
                  <label className='label'>
                    <span className='label-text font-semibold uppercase tracking-wider text-xs opacity-60'>Content</span>
                  </label>

                  {isPreview ? (
                    <div className="prose prose-sm md:prose-base max-w-none min-h-[300px] p-6 bg-base-200/30 rounded-lg border border-base-content/10 overflow-auto">
                        <ReactMarkdown rehypePlugins={[rehypeSanitize]}>
                            {content || "*No content to preview*"}
                        </ReactMarkdown>
                    </div>
                  ) : (
                    <div className="flex flex-col">
                        <MarkdownToolbar textareaRef={textareaRef} content={content} setContent={setContent} />
                        <textarea
                            ref={textareaRef}
                            placeholder='Write your note here (Markdown supported)...'
                            className='textarea textarea-bordered h-[300px] text-base leading-relaxed p-6 rounded-t-none bg-base-200/50 focus:bg-base-100 transition-all font-mono'
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>
                  )}
                </div>

                <div className='card-actions justify-end mt-4'>
                  <button type='submit' className='btn btn-primary btn-wide shadow-lg' disabled={loading}>
                    {loading ? (
                        <span className="loading loading-spinner loading-sm"></span>
                    ) : "Save Note"}
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default CreatePage
