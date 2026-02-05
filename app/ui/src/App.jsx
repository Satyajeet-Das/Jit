import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import TimelineView from "./components/TimelineView";
import SettingsView from "./components/SettingsView";

function App() {
  const [activeTab, setActiveTab] = useState("timeline");
  const [syncStatus, setSyncStatus] = useState("synced"); // offline, syncing, synced
  const [isEncrypted, setIsEncrypted] = useState(true);
  const [entries, setEntries] = useState([]);
  const [newEntry, setNewEntry] = useState("");
  const [showEditor, setShowEditor] = useState(false);
  const [storageInfo, setStorageInfo] = useState({
    path: "",
    totalEntries: 0,
    storageUsed: "0.00 MB"
  });

  const formatEntry = (entry) => {
    const timestamp = entry.timestamp || new Date().toISOString();
    const dateObj = new Date(timestamp);
    const date = dateObj.toISOString().split("T")[0];
    const time = dateObj.toTimeString().slice(0, 5);
    return {
      id: entry.id || Date.now(),
      date,
      time,
      preview: entry.message || entry.preview || "",
      timestamp
    };
  };

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      if (!window.api?.getEntries) {
        return;
      }

      try {
        const [fetchedEntries, fetchedStorage] = await Promise.all([
          window.api.getEntries(),
          window.api.getStorageInfo()
        ]);

        if (!isMounted) return;

        setEntries(fetchedEntries.map(formatEntry));
        if (fetchedStorage) {
          setStorageInfo(fetchedStorage);
        }
      } catch {
        if (!isMounted) return;
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleNewEntry = async () => {
    if (!newEntry.trim()) return;

    try {
      if (window.api?.addEntry) {
        const savedEntry = await window.api.addEntry(newEntry.trim());
        const formattedEntry = formatEntry(savedEntry);
        setEntries([formattedEntry, ...entries]);
        const updatedStorage = await window.api.getStorageInfo();
        if (updatedStorage) {
          setStorageInfo(updatedStorage);
        }
      } else {
        const now = new Date();
        const newEntryObj = {
          id: Date.now(),
          date: now.toISOString().split("T")[0],
          time: now.toTimeString().slice(0, 5),
          preview: newEntry
        };
        setEntries([newEntryObj, ...entries]);
      }
      setNewEntry("");
      setShowEditor(false);
    } catch {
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
            isEncrypted={isEncrypted}
          />
        )}

        {activeTab === "settings" && (
          <SettingsView
            isEncrypted={isEncrypted}
            setIsEncrypted={setIsEncrypted}
            syncStatus={syncStatus}
            setSyncStatus={setSyncStatus}
            entries={entries}
            storageInfo={storageInfo}
          />
        )}
      </main>
    </div>
  );
}

export default App;