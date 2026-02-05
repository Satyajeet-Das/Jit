function SettingsView({ 
  isEncrypted, 
  setIsEncrypted, 
  syncStatus, 
  setSyncStatus, 
  entries,
  storageInfo
}) {
  const syncColors = {
    offline: "text-gray-500",
    syncing: "text-blue-400",
    synced: "text-green-500"
  };

  return (
    <div className="flex-1 overflow-y-auto px-8 py-6">
      <h2 className="text-2xl font-bold text-gray-100 mb-8">Settings</h2>
      
      <div className="max-w-2xl space-y-6">
        {/* Encryption Section */}
        <div className="p-6 bg-[#14161a] border border-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-100 mb-4">Encryption</h3>
          
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-gray-300 mb-1">Encrypted Backup</p>
              <p className="text-sm text-gray-500">End-to-end encryption for your journal</p>
            </div>
            <button
              onClick={() => setIsEncrypted(!isEncrypted)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                isEncrypted ? "bg-green-500" : "bg-gray-700"
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  isEncrypted ? "translate-x-6" : ""
                }`}
              />
            </button>
          </div>

          {isEncrypted && (
            <div className="mt-4 pt-4 border-t border-gray-800">
              <button className="px-4 py-2 bg-gray-800 text-gray-300 rounded-md hover:bg-gray-700 transition-colors text-sm">
                Change Encryption Password
              </button>
            </div>
          )}
        </div>

        {/* Sync Section */}
        <div className="p-6 bg-[#14161a] border border-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-100 mb-4">Sync</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-300 mb-1">Status</p>
                <p className={`text-sm ${syncColors[syncStatus]}`}>
                  {syncStatus === "synced" && "All changes synced"}
                  {syncStatus === "syncing" && "Syncing changes..."}
                  {syncStatus === "offline" && "Offline - will sync when connected"}
                </p>
              </div>
              <button
                onClick={() => {
                  setSyncStatus("syncing");
                  setTimeout(() => setSyncStatus("synced"), 2000);
                }}
                className="px-4 py-2 bg-gray-800 text-gray-300 rounded-md hover:bg-gray-700 transition-colors text-sm"
              >
                Manual Sync
              </button>
            </div>
          </div>
        </div>

        {/* Storage Section */}
        <div className="p-6 bg-[#14161a] border border-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-100 mb-4">Storage</h3>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Local Path</span>
              <span className="text-gray-300 font-mono">
                {storageInfo?.path || "~/.jit/app.db"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Total Entries</span>
              <span className="text-gray-300">
                {storageInfo?.totalEntries ?? entries.length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Storage Used</span>
              <span className="text-gray-300">
                {storageInfo?.storageUsed || "0.00 MB"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsView;
