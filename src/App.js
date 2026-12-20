import React, { useState } from "react";
import { PomodoroProvider, usePomodoro } from "./context/PomodoroContext";
import Header from "./components/common/Header";
import Home from "./pages/Home";
import StatisticsPage from "./pages/StatisticsPage";

function PomodoroApp() {
  const [page, setPage] = useState("home");
  const { settings, updateSettings, completionNotice, clearCompletionNotice } = usePomodoro();
  return (
    <div className={`app-shell theme-${settings.theme}`}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <Header page={page} onNavigate={setPage} theme={settings.theme} onThemeToggle={() => updateSettings({ theme: settings.theme === "dark" ? "light" : "dark" })} soundEnabled={settings.soundEnabled} onSoundToggle={() => updateSettings({ soundEnabled: !settings.soundEnabled })} />
      <main className="main-content">
        {completionNotice && <div className="completion-toast" role="status"><span><strong>{completionNotice.title}</strong><small>{completionNotice.body}</small></span><button aria-label="Dismiss message" onClick={clearCompletionNotice}>×</button></div>}
        {page === "home" ? <Home /> : <StatisticsPage />}
      </main>
      <footer className="app-footer"><span>Small steps add up.</span><span>Focus with intention <b>✳</b></span></footer>
    </div>
  );
}

export default function App() {
  return <PomodoroProvider><PomodoroApp /></PomodoroProvider>;
}
