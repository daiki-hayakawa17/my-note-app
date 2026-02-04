import type { Note } from "./MyNotesApp";

type NoteItemProps = {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: number) => void;
};

function NoteItem({ note, onEdit, onDelete }: NoteItemProps) {
    return (
      <div className="note-item">
        <h3 className="note-title">{note.title}</h3>
        <p className="note-content">{note.content}</p>
        <div className="button-group">
          <button onClick={() => onEdit(note)}>編集</button>
          <button onClick={() => onDelete(note.id)}>削除</button>
        </div>
      </div>
    );
}

export default NoteItem;