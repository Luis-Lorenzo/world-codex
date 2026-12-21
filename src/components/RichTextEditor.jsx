import React, { useEffect, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { Table, TableRow, TableHeader, TableCell } from '@tiptap/extension-table';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Heading2,
  Heading3,
  Heading4,
  List,
  ListOrdered,
  Quote,
  Table as TableIcon,
  Image as ImageIcon,
  Minus,
  Undo2,
  Redo2,
  Save,
  RotateCcw,
  Download,
} from 'lucide-react';

function ToolbarButton({ onClick, active, disabled, title, children }) {
  return (
    <button
      type="button"
      className={`tiptap-btn ${active ? 'is-active' : ''}`}
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
    >
      {children}
    </button>
  );
}

/**
 * Editor de texto enriquecido basado en TipTap adaptado a la paleta oscura de World Codex.
 */
export function RichTextEditor({
  initialHtml,
  onSave,
  onReset,
  onExport,
  hasOverride,
}) {
  const [dirty, setDirty] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
      }),
      Image.configure({
        inline: false,
        allowBase64: true,
      }),
      Table.configure({
        resizable: false,
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: initialHtml || '<p></p>',
    onUpdate: () => {
      setDirty(true);
      setSavedFeedback(false);
    },
  });

  useEffect(() => {
    if (editor && initialHtml !== undefined) {
      const current = editor.getHTML();
      if (current !== initialHtml) {
        editor.commands.setContent(initialHtml || '<p></p>');
      }
      setDirty(false);
    }
  }, [editor, initialHtml]);

  if (!editor) return null;

  const handleSave = () => {
    const html = editor.getHTML();
    const ok = onSave?.(html);
    if (ok !== false) {
      setDirty(false);
      setSavedFeedback(true);
      setTimeout(() => setSavedFeedback(false), 2600);
    }
  };

  const handleInsertImage = () => {
    const url = window.prompt(
      'Introduce la URL o ruta local de la imagen (ejemplo: ./docx-media/rw_image10.png):'
    );
    if (url && url.trim()) {
      editor.chain().focus().setImage({ src: url.trim() }).run();
    }
  };

  return (
    <div className="tiptap-shell">
      <div className="tiptap-toolbar" role="toolbar" aria-label="Herramientas del editor">
        <div className="tiptap-toolbar-group">
          <ToolbarButton
            title="Negrita"
            active={editor.isActive('bold')}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <Bold size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Cursiva"
            active={editor.isActive('italic')}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <Italic size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Subrayado"
            active={editor.isActive('underline')}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            <UnderlineIcon size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Tachado"
            active={editor.isActive('strike')}
            onClick={() => editor.chain().focus().toggleStrike().run()}
          >
            <Strikethrough size={15} />
          </ToolbarButton>
        </div>

        <span className="tiptap-sep" aria-hidden="true" />

        <div className="tiptap-toolbar-group">
          <ToolbarButton
            title="Título 2"
            active={editor.isActive('heading', { level: 2 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          >
            <Heading2 size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Título 3"
            active={editor.isActive('heading', { level: 3 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          >
            <Heading3 size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Título 4"
            active={editor.isActive('heading', { level: 4 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
          >
            <Heading4 size={15} />
          </ToolbarButton>
        </div>

        <span className="tiptap-sep" aria-hidden="true" />

        <div className="tiptap-toolbar-group">
          <ToolbarButton
            title="Lista con viñetas"
            active={editor.isActive('bulletList')}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            <List size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Lista numerada"
            active={editor.isActive('orderedList')}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          >
            <ListOrdered size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Cita"
            active={editor.isActive('blockquote')}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
          >
            <Quote size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Línea divisoria"
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
          >
            <Minus size={15} />
          </ToolbarButton>
        </div>

        <span className="tiptap-sep" aria-hidden="true" />

        <div className="tiptap-toolbar-group">
          <ToolbarButton
            title="Insertar tabla 3x3"
            onClick={() =>
              editor
                .chain()
                .focus()
                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                .run()
            }
          >
            <TableIcon size={15} />
          </ToolbarButton>
          <ToolbarButton title="Insertar imagen" onClick={handleInsertImage}>
            <ImageIcon size={15} />
          </ToolbarButton>
        </div>

        <span className="tiptap-sep" aria-hidden="true" />

        <div className="tiptap-toolbar-group">
          <ToolbarButton
            title="Deshacer"
            disabled={!editor.can().undo()}
            onClick={() => editor.chain().focus().undo().run()}
          >
            <Undo2 size={15} />
          </ToolbarButton>
          <ToolbarButton
            title="Rehacer"
            disabled={!editor.can().redo()}
            onClick={() => editor.chain().focus().redo().run()}
          >
            <Redo2 size={15} />
          </ToolbarButton>
        </div>

        <div className="tiptap-toolbar-actions">
          <span className="tiptap-status">
            {savedFeedback
              ? 'Guardado en este navegador'
              : dirty
                ? 'Cambios sin guardar'
                : hasOverride
                  ? 'Editado localmente'
                  : 'Original del Word'}
          </span>

          <button type="button" className="codex-button codex-button--sm" onClick={onExport}>
            <Download size={14} />
            <span>Exportar</span>
          </button>

          {hasOverride && (
            <button
              type="button"
              className="codex-button codex-button--sm codex-button--ghost"
              onClick={onReset}
            >
              <RotateCcw size={14} />
              <span>Restaurar</span>
            </button>
          )}

          <button
            type="button"
            className="codex-button codex-button--sm codex-button--primary"
            onClick={handleSave}
          >
            <Save size={14} />
            <span>Guardar</span>
          </button>
        </div>
      </div>

      <EditorContent editor={editor} className="tiptap-content codex-prose" />
    </div>
  );
}
