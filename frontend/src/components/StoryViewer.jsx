import { X } from "lucide-react";

export default function StoryViewer({ story, onClose }) {
  if (!story) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center px-4">
      <div className="bg-slate-900 rounded-2xl max-w-md w-full p-4 animate-fadeIn">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-white">{story.name}'s Story</h2>
          <button onClick={onClose}>
            <X className="text-white w-5 h-5" />
          </button>
        </div>

        <div className="rounded-xl overflow-hidden">
          <img
            src={story.image}
            alt={story.name}
            className="w-full h-[500px] object-cover"
          />
        </div>
      </div>
    </div>
  );
}