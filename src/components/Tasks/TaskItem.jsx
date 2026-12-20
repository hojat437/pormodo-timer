import React, { useState } from "react";

export default function TaskItem({ task, active, onToggle, onActivate, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const save = (event) => {
    event.preventDefault();
    if (draft.trim()) onUpdate(task.id, draft);
    setEditing(false);
  };
  return (
    <li className={`task-item ${active ? "task-active" : ""} ${task.completed ? "task-completed" : ""}`}>
      <button className="check-button" aria-label={task.completed ? `Mark ${task.title} incomplete` : `Complete ${task.title}`} onClick={() => onToggle(task.id)}>{task.completed ? "✓" : ""}</button>
      {editing ? <form className="edit-task-form" onSubmit={save}><input aria-label="Edit task" autoFocus value={draft} onChange={(event) => setDraft(event.target.value)} /><button type="submit">Save</button></form> : <button className="task-title" onClick={() => !task.completed && onActivate(task.id)} aria-pressed={active}>{task.title}</button>}
      <div className="task-actions">
        {!task.completed && <button className="icon-button" aria-label={`Edit ${task.title}`} onClick={() => { setDraft(task.title); setEditing(true); }}>✎</button>}
        <button className="icon-button delete-task" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task.id)}>×</button>
      </div>
    </li>
  );
}
