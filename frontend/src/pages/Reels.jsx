import SocialLayout from "../components/SocialLayout";
import { Heart, MessageCircle, Send } from "lucide-react";

export default function Reels() {
  const reels = [
    {
      id: 1,
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
      username: "travelreels",
      caption: "Wander more, worry less.",
    },
    {
      id: 2,
      video: "https://www.w3schools.com/html/movie.mp4",
      username: "foodclips",
      caption: "Quick bites and happy vibes.",
    },
  ];

  return (
    <SocialLayout>
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        {reels.map((reel) => (
          <div key={reel.id} className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <video controls className="w-full h-[600px] object-cover bg-black">
              <source src={reel.video} type="video/mp4" />
            </video>

            <div className="absolute right-4 bottom-24 flex flex-col gap-5 text-white">
              <Heart className="w-7 h-7" />
              <MessageCircle className="w-7 h-7" />
              <Send className="w-7 h-7" />
            </div>

            <div className="absolute left-4 bottom-4 text-white">
              <p className="font-semibold">{reel.username}</p>
              <p className="text-sm">{reel.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </SocialLayout>
  );
}