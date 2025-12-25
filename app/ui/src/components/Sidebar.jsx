import { FileText, Settings, Lock, Calendar, Check, Circle, WifiOff } from "lucide-react";

function Sidebar({ activeTab, setActiveTab, syncStatus, isEncrypted }) {
  const syncIcons = {
    offline: <WifiOff className="w-4 h-4" />,
    syncing: <Circle className="w-4 h-4 animate-spin" />,
    synced: <Check className="w-4 h-4" />
  };

  const syncColors = {
    offline: "text-gray-500",
    syncing: "text-blue-400",
    synced: "text-green-500"
  };

  return (
    <nav className="w-64 bg-[#14161a] border-r border-gray-800 flex flex-col">
      {/* App Header */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center space-x-2 mb-6">
          <FileText className="w-6 h-6 text-green-500" />
          <h1 className="text-xl font-bold text-gray-100">jit</h1>
        </div>
        
        {/* Sync Status */}
        <div className={`flex items-center space-x-2 text-sm ${syncColors[syncStatus]}`}>
          {syncIcons[syncStatus]}
          <span className="capitalize">{syncStatus}</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4">
        <button
          onClick={() => setActiveTab("timeline")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors mb-2 ${
            activeTab === "timeline"
              ? "bg-green-500/10 text-green-500"
              : "text-gray-400 hover:bg-gray-800/50 hover:text-gray-200"
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span>Timeline</span>
        </button>

        <button
          onClick={() => setActiveTab("settings")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
            activeTab === "settings"
              ? "bg-green-500/10 text-green-500"
              : "text-gray-400 hover:bg-gray-800/50 hover:text-gray-200"
          }`}
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-gray-800 text-xs text-gray-500 space-y-2">
        <div className="flex items-center space-x-2">
          <Lock className="w-3 h-3" />
          <span>Encrypted backup {isEncrypted ? "enabled" : "disabled"}</span>
        </div>
        <div>Local: ~/.jit/data</div>
      </div>
    </nav>
  );
}

export default Sidebar;
