import { useState } from 'react';
import type { Note } from './MyNotesApp';

type NoteFormProps = {
    note: Note;
    onSave: (note:Note) => void;
    onCancel: () => void;
};

function NoteForm({ note, onSave, onCancel }: NoteFormProps) {
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);

    return (
        <div className="note-form">
            <label>タイトル</label>
            <input className='form-input' type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="タイトル" />
            <label>内容</label>
            <textarea className='form-textarea' value={content} onChange={(e) => setContent(e.target.value)} placeholder="内容" />
            <div className="button-group">
                <button onClick={() => onSave({...note, title, content})}>保存</button>
                <button onClick={onCancel}>キャンセル</button>
            </div>
        </div>
    );
}

export default NoteForm;