import { Plus, FileText } from "lucide-react";
import JournalEntry from "./JournalEntry";
import EntryEditor from "./EntryEditor";

function TimelineView({ 
  entries, 
  showEditor, 
  setShowEditor, 
  newEntry, 
  setNewEntry, 
  handleNewEntry,
  isEncrypted
}) {
  return (
    <>
      {/* Header with New Entry Button */}
      <div className="px-8 py-6 border-b border-gray-800 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-100">Journal Timeline</h2>
        <button
          onClick={() => setShowEditor(!showEditor)}
          className="flex items-center space-x-2 px-4 py-2 bg-green-500/10 text-green-500 rounded-md hover:bg-green-500/20 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Entry</span>
        </button>
      </div>

      {/* New Entry Editor */}
      <EntryEditor
        newEntry={newEntry}
        setNewEntry={setNewEntry}
        showEditor={showEditor}
        setShowEditor={setShowEditor}
        handleNewEntry={handleNewEntry}
      />

      {/* Timeline Entries */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        {entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
            <FileText className="w-16 h-16 mb-4 opacity-20" />
            <h3 className="text-xl mb-2">No entries yet</h3>
            <p className="text-sm">Start journaling by creating your first entry</p>
          </div>
        ) : (
          <div className="space-y-4 max-w-3xl">
            {entries.map((entry) => (
              <JournalEntry key={entry.id} entry={entry} isEncrypted={isEncrypted} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default TimelineView;
