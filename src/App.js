import React, { useState } from 'react';
import './App.css'; // Optional: for your styles

// 🎯 Higher-Order Component: Logic Layer
const withNoteLogic = (WrappedComponent) => {
  const WithNoteLogic = () => {
    const [notes, setNotes] = useState([]);
    const [currentNote, setCurrentNote] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [editIndex, setEditIndex] = useState(null);

    const handleChange = (e) => setCurrentNote(e.target.value);

    const handleAddOrUpdateNote = () => {
      if (!currentNote.trim()) return;

      if (isEditing) {
        const updatedNotes = [...notes];
        updatedNotes[editIndex] = currentNote.trim();
        setNotes(updatedNotes);
        setIsEditing(false);
        setEditIndex(null);
      } else {
        setNotes([...notes, currentNote.trim()]);
      }

      setCurrentNote('');
    };

    const handleEditNote = (index) => {
      setCurrentNote(notes[index]);
      setIsEditing(true);
      setEditIndex(index);
    };

    const handleClearNotes = () => {
      if (window.confirm('Are you sure you want to clear all notes?')) {
        setNotes([]);
        setCurrentNote('');
        setIsEditing(false);
        setEditIndex(null);
      }
    };

    return (
      <WrappedComponent
        notes={notes}
        currentNote={currentNote}
        isEditing={isEditing}
        onChange={handleChange}
        onAddOrUpdate={handleAddOrUpdateNote}
        onEdit={handleEditNote}
        onClear={handleClearNotes}
      />
    );
  };

  return WithNoteLogic;
};

// 🧱 Presentational Component: UI Layer
const NotesTaker = ({
  notes,
  currentNote,
  isEditing,
  onChange,
  onAddOrUpdate,
  onEdit,
  onClear,
}) => {
  return (
    <div style={styles.container}>
      <h2>NotesTaker</h2>

      <div style={styles.inputGroup}>
        <input
          type="text"
          placeholder="Enter your note..."
          value={currentNote}
          onChange={onChange}
          style={styles.input}
        />
        <button onClick={onAddOrUpdate} style={styles.button}>
          {isEditing ? 'Update Note' : 'Add Note'}
        </button>
      </div>

      {notes.length > 0 && (
        <div style={styles.notesContainer}>
          <h3>Your Notes</h3>
          <ul style={styles.list}>
            {notes.map((note, index) => (
              <li key={index} style={styles.noteItem}>
                <span>{note}</span>
                <button onClick={() => onEdit(index)} style={styles.editButton}>
                  Edit
                </button>
              </li>
            ))}
          </ul>
          <button onClick={onClear} style={styles.clearButton}>
            Clear All Notes
          </button>
        </div>
      )}
    </div>
  );
};

// ✨ Apply HOC
const NotesTakerWithLogic = withNoteLogic(NotesTaker);

// 🚀 App Component
function App() {
  return (
    <div>
      <NotesTakerWithLogic />
    </div>
  );
}

// 🎨 Simple Inline Styling
const styles = {
  container: {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
  },
  inputGroup: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
  },
  input: {
    flex: 1,
    padding: '10px',
    fontSize: '16px',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'black',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
  },
  notesContainer: {
    marginTop: '20px',
  },
  list: {
    listStyle: 'none',
    padding: 0,
  },
  noteItem: {
    background: '#fff',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    marginBottom: '10px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    padding: '6px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  clearButton: {
    marginTop: '15px',
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default App;
