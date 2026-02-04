import type { Note } from "./MyNotesApp";

type NoteListProps = {
    notes: Note[];
    selectedId: number | null;
    onselect?: (id: number) => void;
    onAdd: () => void;
};

function NoteList({ notes, selectedId, onselect, onAdd }: NoteListProps) {
    return (
        <div className="note-list">
            <ul>
                {[...notes].reverse().map(note => (
                    <li
                        key={note.id}
                        onClick={() => onselect && onselect(note.id)}
                        style={{
                            fontWeight: note.id === selectedId ? "bold" : "normal",
                        }}
                    >
                        {note.title}
                    </li>
                ))}
            </ul>
            <button onClick={onAdd}>追加</button>
        </div>
    );
}

export default NoteList;