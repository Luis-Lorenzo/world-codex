import React, { useEffect, useState, useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import { BubbleMenu } from '@tiptap/react/menus';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { Table, TableRow, TableHeader, TableCell } from '@tiptap/extension-table';
import TextAlign from '@tiptap/extension-text-align';
import { TextStyle } from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import CharacterCount from '@tiptap/extension-character-count';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import Typography from '@tiptap/extension-typography';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Code,
  RemoveFormatting,
  Heading2,
  Heading3,
  Heading4,
  Pilcrow,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  ListChecks,
  Quote,
  Table as TableIcon,
  Image as ImageIcon,
  Link2,
  Unlink,
  Highlighter,
  Palette,
  Minus,
  Undo2,
  Redo2,
  Save,
  RotateCcw,
  Download,
  Maximize2,
  Minimize2,
  Subscript as SubIcon,
  Superscript as SupIcon,
  Upload,
  Rows3,
  Columns3,
  Trash2,
  Combine,
} from 'lucide-react';
import '../styles/editor.css';

const TEXT_COLORS = [
  { label: 'Pergamino', value: '#f5ebd6' },
  { label: 'Oro Imperial', value: '#e8c474' },
  { label: 'Azul Arcano', value: '#75c8ff' },
  { label: 'Esmeralda', value: '#6ee7b7' },
  { label: 'Amatista', value: '#c4a8f0' },
  { label: 'Carmesí', value: '#f07878' },
  { label: 'Plata', value: '#a6b7ca' },
];

const HIGHLIGHT_COLORS = [
  { label: 'Oro suave', value: 'rgba(226, 195, 136, 0.28)' },
  { label: 'Azul arcano', value: 'rgba(117, 200, 255, 0.25)' },
  { label: 'Esmeralda', value: 'rgba(110, 231, 183, 0.24)' },
  { label: 'Amatista', value: 'rgba(196, 168, 240, 0.28)' },
  { label: 'Carmesí', value: 'rgba(240, 108, 108, 0.28)' },
];

function ToolBtn({ onClick, active, disabled, danger, title, children }) {
  return (
    <button
      type="button"
      className={`studio-btn ${active ? 'is-active' : ''} ${danger ? 'studio-btn--danger' : ''}`}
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
 * Editor editorial profesional basado en TipTap v3 (BubbleMenu, tablas redimensionables,
 * colores, resaltados, alineación, checklists, enlaces, subida/arrastre de imágenes,
 * contador de palabras, atajo Ctrl+S y modo enfoque a pantalla completa).
 */
export function RichTextEditor({
  initialHtml,
  onSave,
  onReset,
  onExport,
  hasOverride,
  dmConnected = false,
  onOpenDmModal,
}) {
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const [activeDrawer, setActiveDrawer] = useState(null); // 'color' | 'highlight' | 'link' | 'image' | null
  const [linkUrl, setLinkUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: false,
      }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: {
          rel: 'noopener noreferrer nofollow',
        },
      }),
      Image.configure({
        inline: false,
        allowBase64: true,
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      Typography,
      Subscript,
      Superscript,
      CharacterCount,
      Placeholder.configure({
        placeholder: 'Escribe aquí el lore, reglas o notas del universo… (selecciona texto para el menú rápido)',
      }),
    ],
    content: initialHtml || '<p></p>',
    editorProps: {
      attributes: {
        lang: 'es-ES',
        spellcheck: 'true',
      },
      handleDrop(view, event) {
        const files = event.dataTransfer?.files;
        if (!files || files.length === 0) return false;
        const file = files[0];
        if (!file.type.startsWith('image/')) return false;
        event.preventDefault();
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            const { schema } = view.state;
            const coords = view.posAtCoords({ left: event.clientX, top: event.clientY });
            const node = schema.nodes.image.create({ src: reader.result });
            const tr = view.state.tr.insert(coords ? coords.pos : view.state.selection.from, node);
            view.dispatch(tr);
          }
        };
        reader.readAsDataURL(file);
        return true;
      },
    },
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

  const handleSave = useCallback(async () => {
    if (!editor || saving) return;
    const html = editor.getHTML();
    setSaving(true);
    setSaveError('');
    setSaveMessage('');
    try {
      const res = await onSave?.(html);
      const ok = typeof res === 'object' && res !== null ? res.ok : res !== false;
      if (ok) {
        setDirty(false);
        setSavedFeedback(true);
        if (res?.mode === 'github') {
          setSaveMessage('Publicado en GitHub (~40 s en actualizar la web)');
        } else {
          setSaveMessage('Guardado solo en este navegador');
        }
        setTimeout(() => setSavedFeedback(false), 4500);
      } else if (res?.error) {
        setSaveError(res.error);
      }
    } finally {
      setSaving(false);
    }
  }, [editor, onSave, saving]);

  // Atajo Ctrl+S / Cmd+S para guardar y Escape para salir de pantalla completa
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSave();
      } else if (e.key === 'Escape' && fullscreen) {
        setFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSave, fullscreen]);

  if (!editor) return null;

  const toggleDrawer = (name) => {
    if (activeDrawer === name) {
      setActiveDrawer(null);
      return;
    }
    if (name === 'link') {
      setLinkUrl(editor.getAttributes('link').href || '');
    }
    setActiveDrawer(name);
  };

  const applyLink = (e) => {
    e.preventDefault();
    const trimmed = linkUrl.trim();
    if (!trimmed) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
    } else {
      editor.chain().focus().extendMarkRange('link').setLink({ href: trimmed }).run();
    }
    setActiveDrawer(null);
  };

  const applyImageUrl = (e) => {
    e.preventDefault();
    if (imageUrl.trim()) {
      editor.chain().focus().setImage({ src: imageUrl.trim() }).run();
      setImageUrl('');
      setActiveDrawer(null);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        editor.chain().focus().setImage({ src: reader.result }).run();
        setActiveDrawer(null);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const isInTable = editor.isActive('table');
  const words = editor.storage.characterCount.words();
  const characters = editor.storage.characterCount.characters();
  const readMinutes = Math.max(1, Math.round(words / 200));

  return (
    <div className={`studio-editor ${fullscreen ? 'studio-editor--fullscreen' : ''}`}>
      {/* Barra principal sticky */}
      <div className="studio-toolbar" role="toolbar" aria-label="Herramientas del editor">
        {/* Bloques / Títulos */}
        <div className="studio-group">
          <ToolBtn
            title="Párrafo normal"
            active={editor.isActive('paragraph')}
            onClick={() => editor.chain().focus().setParagraph().run()}
          >
            <Pilcrow size={15} />
          </ToolBtn>
          <ToolBtn
            title="Título de sección (H2)"
            active={editor.isActive('heading', { level: 2 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          >
            <Heading2 size={15} />
          </ToolBtn>
          <ToolBtn
            title="Subtítulo (H3)"
            active={editor.isActive('heading', { level: 3 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          >
            <Heading3 size={15} />
          </ToolBtn>
          <ToolBtn
            title="Encabezado menor (H4)"
            active={editor.isActive('heading', { level: 4 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
          >
            <Heading4 size={15} />
          </ToolBtn>
        </div>

        <span className="studio-sep" aria-hidden="true" />

        {/* Estilo inline */}
        <div className="studio-group">
          <ToolBtn
            title="Negrita (Ctrl+B)"
            active={editor.isActive('bold')}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <Bold size={15} />
          </ToolBtn>
          <ToolBtn
            title="Cursiva (Ctrl+I)"
            active={editor.isActive('italic')}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <Italic size={15} />
          </ToolBtn>
          <ToolBtn
            title="Subrayado (Ctrl+U)"
            active={editor.isActive('underline')}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            <UnderlineIcon size={15} />
          </ToolBtn>
          <ToolBtn
            title="Tachado"
            active={editor.isActive('strike')}
            onClick={() => editor.chain().focus().toggleStrike().run()}
          >
            <Strikethrough size={15} />
          </ToolBtn>
          <ToolBtn
            title="Código / Fórmula"
            active={editor.isActive('code')}
            onClick={() => editor.chain().focus().toggleCode().run()}
          >
            <Code size={15} />
          </ToolBtn>
          <ToolBtn
            title="Subíndice"
            active={editor.isActive('subscript')}
            onClick={() => editor.chain().focus().toggleSubscript().run()}
          >
            <SubIcon size={15} />
          </ToolBtn>
          <ToolBtn
            title="Superíndice"
            active={editor.isActive('superscript')}
            onClick={() => editor.chain().focus().toggleSuperscript().run()}
          >
            <SupIcon size={15} />
          </ToolBtn>
          <ToolBtn
            title="Color de texto"
            active={activeDrawer === 'color'}
            onClick={() => toggleDrawer('color')}
          >
            <Palette size={15} />
          </ToolBtn>
          <ToolBtn
            title="Resaltar texto"
            active={activeDrawer === 'highlight' || editor.isActive('highlight')}
            onClick={() => toggleDrawer('highlight')}
          >
            <Highlighter size={15} />
          </ToolBtn>
          <ToolBtn
            title="Limpiar formato"
            onClick={() => editor.chain().focus().unsetAllMarks().run()}
          >
            <RemoveFormatting size={15} />
          </ToolBtn>
        </div>

        <span className="studio-sep" aria-hidden="true" />

        {/* Alineación */}
        <div className="studio-group">
          <ToolBtn
            title="Alinear a la izquierda"
            active={editor.isActive({ textAlign: 'left' })}
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
          >
            <AlignLeft size={15} />
          </ToolBtn>
          <ToolBtn
            title="Centrar"
            active={editor.isActive({ textAlign: 'center' })}
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
          >
            <AlignCenter size={15} />
          </ToolBtn>
          <ToolBtn
            title="Alinear a la derecha"
            active={editor.isActive({ textAlign: 'right' })}
            onClick={() => editor.chain().focus().setTextAlign('right').run()}
          >
            <AlignRight size={15} />
          </ToolBtn>
          <ToolBtn
            title="Justificar"
            active={editor.isActive({ textAlign: 'justify' })}
            onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          >
            <AlignJustify size={15} />
          </ToolBtn>
        </div>

        <span className="studio-sep" aria-hidden="true" />

        {/* Listas y bloques */}
        <div className="studio-group">
          <ToolBtn
            title="Lista con viñetas"
            active={editor.isActive('bulletList')}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            <List size={15} />
          </ToolBtn>
          <ToolBtn
            title="Lista numerada"
            active={editor.isActive('orderedList')}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          >
            <ListOrdered size={15} />
          </ToolBtn>
          <ToolBtn
            title="Lista de tareas"
            active={editor.isActive('taskList')}
            onClick={() => editor.chain().focus().toggleTaskList().run()}
          >
            <ListChecks size={15} />
          </ToolBtn>
          <ToolBtn
            title="Cita / Texto narrativo"
            active={editor.isActive('blockquote')}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
          >
            <Quote size={15} />
          </ToolBtn>
          <ToolBtn
            title="Separador horizontal"
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
          >
            <Minus size={15} />
          </ToolBtn>
        </div>

        <span className="studio-sep" aria-hidden="true" />

        {/* Enlaces, imágenes y tablas */}
        <div className="studio-group">
          <ToolBtn
            title="Insertar o editar enlace"
            active={activeDrawer === 'link' || editor.isActive('link')}
            onClick={() => toggleDrawer('link')}
          >
            <Link2 size={15} />
          </ToolBtn>
          <ToolBtn
            title="Insertar o subir imagen"
            active={activeDrawer === 'image'}
            onClick={() => toggleDrawer('image')}
          >
            <ImageIcon size={15} />
          </ToolBtn>
          <ToolBtn
            title="Insertar tabla 3×3"
            active={isInTable}
            onClick={() =>
              editor
                .chain()
                .focus()
                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                .run()
            }
          >
            <TableIcon size={15} />
          </ToolBtn>
        </div>

        <span className="studio-sep" aria-hidden="true" />

        {/* Historial y pantalla completa */}
        <div className="studio-group">
          <ToolBtn
            title="Deshacer (Ctrl+Z)"
            disabled={!editor.can().undo()}
            onClick={() => editor.chain().focus().undo().run()}
          >
            <Undo2 size={15} />
          </ToolBtn>
          <ToolBtn
            title="Rehacer (Ctrl+Y)"
            disabled={!editor.can().redo()}
            onClick={() => editor.chain().focus().redo().run()}
          >
            <Redo2 size={15} />
          </ToolBtn>
          <ToolBtn
            title={fullscreen ? 'Salir de pantalla completa (Esc)' : 'Modo enfoque (pantalla completa)'}
            active={fullscreen}
            onClick={() => setFullscreen((f) => !f)}
          >
            {fullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </ToolBtn>
        </div>

        {/* Estado y botones de guardado */}
        <div className="studio-actions">
          <span
            className={`studio-status-pill ${
              savedFeedback
                ? 'studio-status-pill--saved'
                : dirty
                  ? 'studio-status-pill--dirty'
                  : ''
            }`}
            title={saveError || saveMessage || undefined}
          >
            {saving
              ? dmConnected
                ? 'Subiendo a GitHub…'
                : 'Guardando…'
              : saveError
                ? 'Error GitHub (guardado local)'
                : savedFeedback
                  ? dmConnected
                    ? 'Publicado en GitHub'
                    : 'Guardado (local)'
                  : dirty
                    ? 'Sin guardar'
                    : hasOverride
                      ? dmConnected
                        ? 'Editado (GitHub)'
                        : 'Editado localmente'
                      : 'Original'}
          </span>

          {!dmConnected && onOpenDmModal && (
            <button
              type="button"
              className="codex-button codex-button--sm codex-button--ghost"
              onClick={onOpenDmModal}
              title="Conectar token de GitHub para que Guardar publique directamente en la web"
            >
              <span>Activar Modo DM</span>
            </button>
          )}

          <button type="button" className="codex-button codex-button--sm" onClick={onExport}>
            <Download size={14} />
            <span>Exportar</span>
          </button>

          {hasOverride && (
            <button
              type="button"
              className="codex-button codex-button--sm codex-button--ghost"
              onClick={onReset}
              disabled={saving}
            >
              <RotateCcw size={14} />
              <span>Restaurar</span>
            </button>
          )}

          <button
            type="button"
            className="codex-button codex-button--sm codex-button--primary"
            onClick={handleSave}
            disabled={saving}
          >
            <Save size={14} />
            <span>{saving ? 'Guardando…' : dmConnected ? 'Guardar en GitHub' : 'Guardar'}</span>
          </button>
        </div>
      </div>

      {(saveError || (savedFeedback && saveMessage)) && (
        <div
          className="studio-subbar"
          style={{
            justifyContent: 'space-between',
            color: saveError ? '#ffb8b8' : '#b7f5d8',
            fontSize: '0.82rem',
          }}
        >
          <span>{saveError || saveMessage}</span>
        </div>
      )}

      {/* Sub-barra: Color de texto */}
      {activeDrawer === 'color' && (
        <div className="studio-subbar">
          <span className="studio-subbar-label">Color de texto</span>
          <div className="studio-swatches">
            {TEXT_COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                className="studio-swatch"
                style={{ backgroundColor: c.value }}
                title={c.label}
                onClick={() => {
                  editor.chain().focus().setColor(c.value).run();
                  setActiveDrawer(null);
                }}
              />
            ))}
          </div>
          <button
            type="button"
            className="studio-btn"
            onClick={() => {
              editor.chain().focus().unsetColor().run();
              setActiveDrawer(null);
            }}
          >
            Restablecer
          </button>
        </div>
      )}

      {/* Sub-barra: Resaltado */}
      {activeDrawer === 'highlight' && (
        <div className="studio-subbar">
          <span className="studio-subbar-label">Resaltado</span>
          <div className="studio-swatches">
            {HIGHLIGHT_COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                className="studio-swatch"
                style={{ backgroundColor: c.value }}
                title={c.label}
                onClick={() => {
                  editor.chain().focus().toggleHighlight({ color: c.value }).run();
                  setActiveDrawer(null);
                }}
              />
            ))}
          </div>
          <button
            type="button"
            className="studio-btn"
            onClick={() => {
              editor.chain().focus().unsetHighlight().run();
              setActiveDrawer(null);
            }}
          >
            Quitar resaltado
          </button>
        </div>
      )}

      {/* Sub-barra: Enlace */}
      {activeDrawer === 'link' && (
        <form className="studio-subbar" onSubmit={applyLink}>
          <span className="studio-subbar-label">Enlace</span>
          <input
            type="text"
            className="studio-inline-input"
            placeholder="https://... o #/categoria/mundo/primordia"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            autoFocus
          />
          <button type="submit" className="codex-button codex-button--sm codex-button--primary">
            Aplicar
          </button>
          {editor.isActive('link') && (
            <ToolBtn
              title="Quitar enlace"
              danger
              onClick={() => {
                editor.chain().focus().unsetLink().run();
                setActiveDrawer(null);
              }}
            >
              <Unlink size={14} />
            </ToolBtn>
          )}
        </form>
      )}

      {/* Sub-barra: Imagen (URL o subida directa desde PC) */}
      {activeDrawer === 'image' && (
        <form className="studio-subbar" onSubmit={applyImageUrl}>
          <span className="studio-subbar-label">Imagen</span>
          <input
            type="text"
            className="studio-inline-input"
            placeholder="URL o ruta local (ej. ./banners/dioses.jpg)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            autoFocus
          />
          <button type="submit" className="codex-button codex-button--sm codex-button--primary">
            Insertar URL
          </button>
          <label className="studio-file-label">
            <Upload size={14} aria-hidden="true" />
            <span>Subir desde PC</span>
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleFileUpload}
            />
          </label>
        </form>
      )}

      {/* Sub-barra contextual automática cuando el cursor está dentro de una tabla */}
      {isInTable && (
        <div className="studio-subbar" aria-label="Herramientas de tabla">
          <span className="studio-subbar-label">Tabla</span>
          <ToolBtn
            title="Añadir fila arriba"
            onClick={() => editor.chain().focus().addRowBefore().run()}
          >
            <Rows3 size={14} />
            <span>+Fila arriba</span>
          </ToolBtn>
          <ToolBtn
            title="Añadir fila abajo"
            onClick={() => editor.chain().focus().addRowAfter().run()}
          >
            <Rows3 size={14} />
            <span>+Fila abajo</span>
          </ToolBtn>
          <ToolBtn
            title="Eliminar fila"
            danger
            onClick={() => editor.chain().focus().deleteRow().run()}
          >
            <span>−Fila</span>
          </ToolBtn>

          <span className="studio-sep" aria-hidden="true" />

          <ToolBtn
            title="Añadir columna izquierda"
            onClick={() => editor.chain().focus().addColumnBefore().run()}
          >
            <Columns3 size={14} />
            <span>+Col izq</span>
          </ToolBtn>
          <ToolBtn
            title="Añadir columna derecha"
            onClick={() => editor.chain().focus().addColumnAfter().run()}
          >
            <Columns3 size={14} />
            <span>+Col der</span>
          </ToolBtn>
          <ToolBtn
            title="Eliminar columna"
            danger
            onClick={() => editor.chain().focus().deleteColumn().run()}
          >
            <span>−Col</span>
          </ToolBtn>

          <span className="studio-sep" aria-hidden="true" />

          <ToolBtn
            title="Combinar o dividir celdas"
            onClick={() => editor.chain().focus().mergeOrSplit().run()}
          >
            <Combine size={14} />
            <span>Combinar</span>
          </ToolBtn>
          <ToolBtn
            title="Borrar tabla completa"
            danger
            onClick={() => editor.chain().focus().deleteTable().run()}
          >
            <Trash2 size={14} />
            <span>Borrar tabla</span>
          </ToolBtn>
        </div>
      )}

      {/* Menú flotante contextual al seleccionar texto */}
      <BubbleMenu editor={editor} options={{ placement: 'top' }} className="studio-bubble">
        <ToolBtn
          title="Negrita"
          active={editor.isActive('bold')}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold size={14} />
        </ToolBtn>
        <ToolBtn
          title="Cursiva"
          active={editor.isActive('italic')}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic size={14} />
        </ToolBtn>
        <ToolBtn
          title="Subrayado"
          active={editor.isActive('underline')}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon size={14} />
        </ToolBtn>
        <ToolBtn
          title="Tachado"
          active={editor.isActive('strike')}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <Strikethrough size={14} />
        </ToolBtn>
        <ToolBtn
          title="Resaltar"
          active={editor.isActive('highlight')}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleHighlight({ color: 'rgba(226, 195, 136, 0.28)' })
              .run()
          }
        >
          <Highlighter size={14} />
        </ToolBtn>
        <ToolBtn
          title="Enlace"
          active={editor.isActive('link')}
          onClick={() => toggleDrawer('link')}
        >
          <Link2 size={14} />
        </ToolBtn>
      </BubbleMenu>

      {/* Lienzo principal */}
      <div
        className="studio-canvas-wrap"
        onClick={(e) => {
          if (e.target === e.currentTarget) editor.commands.focus('end');
        }}
      >
        <EditorContent editor={editor} className="studio-canvas codex-prose" />
      </div>

      {/* Barra de estado inferior */}
      <div className="studio-footer">
        <div className="studio-footer-stats">
          <span>
            <strong>{words.toLocaleString('es-ES')}</strong> palabras
          </span>
          <span>
            <strong>{characters.toLocaleString('es-ES')}</strong> caracteres
          </span>
          <span>~{readMinutes} min de lectura</span>
        </div>
        <div>
          Puedes arrastrar imágenes al texto · <span className="studio-kbd">Ctrl+S</span> para guardar
        </div>
      </div>
    </div>
  );
}
