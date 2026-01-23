import React from 'react';
import { Bold, Italic, Heading1, List, Code, Quote } from 'lucide-react';

const MarkdownToolbar = ({ textareaRef, content, setContent }) => {
    
    const insertText = (before, after = "") => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selection = content.substring(start, end);
        
        const newText = 
            content.substring(0, start) + 
            before + 
            selection + 
            after + 
            content.substring(end);

        setContent(newText);

        // Reset cursor position after React re-renders
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(
                start + before.length,
                end + before.length
            );
        }, 0);
    };

    const tools = [
        { icon: <Heading1 className="size-4" />, action: () => insertText("# "), label: "H1" },
        { icon: <Bold className="size-4" />, action: () => insertText("**", "**"), label: "Bold" },
        { icon: <Italic className="size-4" />, action: () => insertText("_", "_"), label: "Italic" },
        { icon: <List className="size-4" />, action: () => insertText("- "), label: "List" },
        { icon: <Code className="size-4" />, action: () => insertText("`", "`"), label: "Code" },
        { icon: <Quote className="size-4" />, action: () => insertText("> "), label: "Quote" },
    ];

    return (
        <div className="flex items-center gap-1 p-1 bg-base-300 rounded-t-lg border-b border-base-content/10 overflow-x-auto no-scrollbar">
            {tools.map((tool, index) => (
                <button
                    key={index}
                    type="button"
                    onClick={tool.action}
                    className="btn btn-ghost btn-sm btn-square hover:bg-primary/20 hover:text-primary transition-colors"
                    title={tool.label}
                >
                    {tool.icon}
                </button>
            ))}
        </div>
    );
};

export default MarkdownToolbar;
