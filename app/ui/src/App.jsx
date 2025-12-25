import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TimelineView from "./components/TimelineView";
import SettingsView from "./components/SettingsView";

function App() {
  const [activeTab, setActiveTab] = useState("timeline");
  const [syncStatus, setSyncStatus] = useState("synced"); // offline, syncing, synced
  const [isEncrypted, setIsEncrypted] = useState(true);
  const [entries, setEntries] = useState([
    { id: 1, date: "2025-12-25", time: "14:30", preview: "Worked on the new feature today. Making good progress with the authentication flow...", encrypted: true },
    { id: 2, date: "2025-12-24", time: "09:15", preview: "Christmas Eve reflections. Thinking about the year ahead and what I want to accomplish...", encrypted: true },
    { id: 3, date: "2025-12-23", time: "22:45", preview: "Late night coding session. Finally figured out that bug that's been haunting me...", encrypted: true },
  ]);
  const [newEntry, setNewEntry] = useState("");
  const [showEditor, setShowEditor] = useState(false);

  const handleNewEntry = () => {
    if (newEntry.trim()) {
      const now = new Date();
      const newEntryObj = {
        id: Date.now(),
        date: now.toISOString().split('T')[0],
        time: now.toTimeString().slice(0, 5),
        preview: newEntry,
        encrypted: isEncrypted
      };
      setEntries([newEntryObj, ...entries]);
      setNewEntry("");
      setShowEditor(false);
    }
  };

  return (
    <div className="w-full h-screen bg-[#1a1d23] text-gray-200 flex overflow-hidden font-mono">
      <Sidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        syncStatus={syncStatus}
        isEncrypted={isEncrypted}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        {activeTab === "timeline" && (
          <TimelineView
            entries={entries}
            showEditor={showEditor}
            setShowEditor={setShowEditor}
            newEntry={newEntry}
            setNewEntry={setNewEntry}
            handleNewEntry={handleNewEntry}
          />
        )}

        {activeTab === "settings" && (
          <SettingsView
            isEncrypted={isEncrypted}
            setIsEncrypted={setIsEncrypted}
            syncStatus={syncStatus}
            setSyncStatus={setSyncStatus}
            entries={entries}
          />
        )}
      </main>
    </div>
  );
}

export default App;