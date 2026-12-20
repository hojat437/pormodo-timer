import React, { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const submit = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    onAdd(title);
    setTitle("");
  };
  return (
    <form className="task-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="new-task">Add a task</label>
      <input id="new-task" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs your attention?" maxLength={120} />
      <button className="button button-primary" type="submit" disabled={!title.trim()}>Add task</button>
    </form>
  );
}
