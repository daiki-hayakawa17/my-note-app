import { useEffect, useState } from "react";
import NoteItem from "./NoteItem";
import NoteList from "./NoteList";
import NoteForm from "./NoteForm";

export type Note = {
  id: number;
  title: string;
  content: string;
};

function MyNotesApp() {
    const [notes, setNotes] = useState<Note[]>(() => {
        const savedNotes = localStorage.getItem("myNotesAppNotes");
        return savedNotes ? JSON.parse(savedNotes) : [];
    });
    
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [editingNote, setEditingNote] = useState<Note | null>(null);

    useEffect(() => {
        const savedNotes = localStorage.getItem("myNotesAppNotes");
        if (savedNotes) {
            setNotes(JSON.parse(savedNotes));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("myNotesAppNotes", JSON.stringify(notes));
    }, [notes]);
    
    useEffect(() => {
        if (notes.length === 0) {
            setSelectedId(null);
            return;
        }

        const latestNote = notes.some(n => n.id === selectedId);
        if (!latestNote) {
            setSelectedId(notes[notes.length - 1].id);
        }
    }, [notes, selectedId]);

    const selectedNote = notes.find(n => n.id === selectedId);

    const handleSave = (note: Note) => {
        const exists = notes.some(n => n.id === note.id);

        if (exists) {
            setNotes(notes.map(n => (n.id === note.id ? note : n)));
        } else {
            setNotes([...notes, note]);
        }
        setEditingNote(null);
        setSelectedId(note.id);
    };

    const handleAdd = () => {
        setEditingNote({
            id: Date.now(),
            title: "",
            content: "",
        });
    };

    const handleCancel = () => {
        setEditingNote(null);
    }

    const handleDelete = (id: number) => {
        setNotes(notes.filter(n => n.id !== id));
    }

    return (
        <div>
            <h1>MyNotes</h1>
            
            <div className="content">
                <NoteList notes={notes} selectedId={selectedId} onselect={setSelectedId} onAdd={handleAdd} />
                {editingNote ? (
                <NoteForm note={editingNote} onSave={handleSave} onCancel={handleCancel} />
                ) : (selectedNote ? (
                    <NoteItem
                        note={selectedNote}
                        onEdit={() => setEditingNote(selectedNote)}
                        onDelete={() => handleDelete(selectedNote.id)}
                        />
                ) : (
                    <p className="empty-message">ノートを追加してください</p>
                ))}
            </div>
        </div>
    );
}

export default MyNotesApp;