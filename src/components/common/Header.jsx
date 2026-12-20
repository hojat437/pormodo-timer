import React from "react";

export default function Header({ page, onNavigate, theme, onThemeToggle, soundEnabled, onSoundToggle }) {
  return (
    <header className="app-header">
      <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); onNavigate("home"); }} aria-label="Tempo home"><span className="brand-mark">t.</span><span>tempo</span></a>
      <nav className="main-nav" aria-label="Main navigation">
        <button className={page === "home" ? "active" : ""} onClick={() => onNavigate("home")}>Timer</button>
        <button className={page === "stats" ? "active" : ""} onClick={() => onNavigate("stats")}>Statistics</button>
      </nav>
      <div className="header-actions">
        <button className="icon-button header-toggle" onClick={onSoundToggle} aria-label={`${soundEnabled ? "Turn off" : "Turn on"} completion sound`} title="Completion sound">{soundEnabled ? "♫" : "♪"}</button>
        <button className="icon-button header-toggle theme-toggle" onClick={onThemeToggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title="Toggle theme">{theme === "dark" ? "☼" : "☾"}</button>
      </div>
    </header>
  );
}
