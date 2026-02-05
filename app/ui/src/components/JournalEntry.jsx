import { Lock, Check } from "lucide-react";

function JournalEntry({ entry, isEncrypted }) {
  return (
    <div className="p-5 bg-[#14161a] border border-gray-800 rounded-lg hover:border-gray-700 transition-colors cursor-pointer group">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3 text-sm text-gray-500">
          <span>{entry.date}</span>
          <span>•</span>
          <span>{entry.time}</span>
        </div>
        <div className="flex items-center space-x-2">
          {isEncrypted && (
            <Lock className="w-3 h-3 text-green-500/70" />
          )}
          <Check className="w-3 h-3 text-green-500" />
        </div>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed line-clamp-2 group-hover:text-gray-200">
        {entry.preview}
      </p>
    </div>
  );
}

export default JournalEntry;
