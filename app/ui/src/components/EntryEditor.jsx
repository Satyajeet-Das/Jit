function EntryEditor({ newEntry, setNewEntry, showEditor, setShowEditor, handleNewEntry }) {
  if (!showEditor) return null;

  return (
    <div className="px-8 py-6 border-b border-gray-800 bg-[#14161a]">
      <textarea
        value={newEntry}
        onChange={(e) => setNewEntry(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setShowEditor(false);
            setNewEntry("");
          }
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            handleNewEntry();
          }
        }}
        placeholder="Write your thoughts... (Cmd/Ctrl+Enter to save, Esc to cancel)"
        className="w-full h-32 bg-[#1a1d23] text-gray-200 rounded-md p-4 resize-none focus:outline-none focus:ring-2 focus:ring-green-500/50 border border-gray-800"
        autoFocus
      />
      <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
        <span>Auto-saves locally • End-to-end encrypted</span>
        <div className="space-x-2">
          <button
            onClick={() => {
              setShowEditor(false);
              setNewEntry("");
            }}
            className="px-3 py-1 hover:text-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleNewEntry}
            className="px-3 py-1 bg-green-500/10 text-green-500 rounded hover:bg-green-500/20"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default EntryEditor;
