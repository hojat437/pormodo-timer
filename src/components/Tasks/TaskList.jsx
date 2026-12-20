import React from "react";
import { usePomodoro } from "../../context/PomodoroContext";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const { tasks, activeTaskId, addTask, updateTask, toggleTask, deleteTask, setActiveTask } = usePomodoro();
  const remaining = tasks.filter((task) => !task.completed).length;
  return (
    <section className="panel tasks-panel" aria-labelledby="tasks-heading">
      <div className="section-heading compact-heading"><div><p className="eyebrow">STAY ON TRACK</p><h2 id="tasks-heading">Your tasks</h2></div><span className="task-count">{remaining} left</span></div>
      <TaskForm onAdd={addTask} />
      {tasks.length ? <ul className="task-list">{tasks.map((task) => <TaskItem key={task.id} task={task} active={activeTaskId === task.id} onToggle={toggleTask} onActivate={setActiveTask} onUpdate={updateTask} onDelete={deleteTask} />)}</ul> : <div className="empty-state"><span aria-hidden="true">✦</span><p>Your list is clear.</p><small>Add a task to give your next session a purpose.</small></div>}
    </section>
  );
}
