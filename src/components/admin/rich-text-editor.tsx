'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Bold,
  Code,
  Eye,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Quote,
  Table,
  Video,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils/cn';

function clientPreviewSanitize(html: string): string {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/\son\w+\s*=\s*(['"]).*?\1/gi, '')
    .replace(/javascript:/gi, '');
}

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
}

export function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value && !previewMode) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value, previewMode]);

  const sync = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const exec = (cmd: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, arg);
    sync();
  };

  const insertHtml = (snippet: string) => {
    editorRef.current?.focus();
    document.execCommand('insertHTML', false, snippet);
    sync();
  };

  const insertLink = () => {
    const url = window.prompt('Enter link URL (https://...)');
    if (!url) return;
    exec('createLink', url);
  };

  const insertCodeBlock = () => {
    const lang = window.prompt('Code language (e.g. typescript, sql, bash)', 'typescript') || 'plaintext';
    insertHtml(
      `<pre><code class="language-${lang.replace(/[^a-z0-9-]/gi, '')}">// Write code here</code></pre><p><br/></p>`
    );
  };

  const insertTable = () => {
    insertHtml(
      `<table><thead><tr><th>Column 1</th><th>Column 2</th></tr></thead><tbody><tr><td>Value 1</td><td>Value 2</td></tr></tbody></table><p><br/></p>`
    );
  };

  const insertVideo = () => {
    const url = window.prompt('Enter YouTube embed URL (https://www.youtube.com/embed/...)');
    if (!url) return;
    insertHtml(
      `<iframe src="${url}" title="Embedded video" width="100%" height="360" allowfullscreen></iframe><p><br/></p>`
    );
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('bucket', 'blog-images');
    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const data = (await res.json()) as { success?: boolean; publicUrl?: string; error?: string };
      if (!res.ok || !data.publicUrl) {
        toast.error(data.error || 'Image upload failed');
        return;
      }
      insertHtml(`<img src="${data.publicUrl}" alt="${file.name}" /><p><br/></p>`);
      toast.success('Image inserted');
    } catch {
      toast.error('Upload failed');
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-2">
        <button type="button" onClick={() => exec('bold')} title="Bold" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <Bold className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => exec('italic')} title="Italic" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <Italic className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => exec('formatBlock', '<h2>')} title="Heading 2" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <Heading2 className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => exec('formatBlock', '<h3>')} title="Heading 3" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <Heading3 className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => exec('insertUnorderedList')} title="Bullet List" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <List className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => exec('insertOrderedList')} title="Ordered List" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <ListOrdered className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => exec('formatBlock', '<blockquote>')} title="Blockquote" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <Quote className="h-4 w-4" />
        </button>
        <button type="button" onClick={insertCodeBlock} title="Code Block" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <Code className="h-4 w-4" />
        </button>
        <button type="button" onClick={insertTable} title="Insert Table" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <Table className="h-4 w-4" />
        </button>
        <button type="button" onClick={insertLink} title="Insert Link" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <LinkIcon className="h-4 w-4" />
        </button>
        <button type="button" onClick={insertVideo} title="Embed Video" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <Video className="h-4 w-4" />
        </button>
        <label title="Upload Image" className="rounded-lg p-1.5 hover:bg-[var(--bg-elevated)] cursor-pointer">
          <ImagePlus className="h-4 w-4" />
          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </label>

        <button
          type="button"
          onClick={() => setPreviewMode((p) => !p)}
          className={cn(
            'ml-auto inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium cursor-pointer',
            previewMode
              ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
              : 'border-[var(--border-color)] text-[var(--text-secondary)]'
          )}
        >
          <Eye className="h-3.5 w-3.5" />
          {previewMode ? 'Edit' : 'Preview'}
        </button>
      </div>

      {previewMode ? (
        <div
          className="article-prose min-h-[280px] p-5"
          dangerouslySetInnerHTML={{ __html: clientPreviewSanitize(value) }}
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={sync}
          className="article-prose min-h-[280px] p-5 focus:outline-none"
        />
      )}
    </div>
  );
}
