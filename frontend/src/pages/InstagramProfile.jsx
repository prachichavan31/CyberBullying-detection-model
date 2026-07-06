import SocialLayout from "../components/SocialLayout";

export default function InstagramProfile() {
  const posts = [
    "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  ];

  return (
    <SocialLayout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="border rounded-2xl border-slate-200 dark:border-slate-800 p-6">
          <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
              <div className="w-full h-full rounded-full bg-slate-900 text-white flex items-center justify-center text-3xl font-bold">
                Y
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <h2 className="text-2xl font-semibold">your_profile</h2>
                <button className="bg-slate-200 dark:bg-slate-800 px-4 py-2 rounded-lg text-sm">
                  Edit profile
                </button>
              </div>

              <div className="flex justify-center sm:justify-start gap-6 mt-4 text-sm">
                <p><span className="font-semibold">6</span> posts</p>
                <p><span className="font-semibold">12.4k</span> followers</p>
                <p><span className="font-semibold">468</span> following</p>
              </div>

              <div className="mt-4">
                <p className="font-semibold">Your Profile</p>
                <p className="text-slate-500 dark:text-slate-300 text-sm">
                  Sharing moments safely with AI moderation.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-8">
            {posts.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt="grid"
                className="w-full aspect-square object-cover rounded-lg"
              />
            ))}
          </div>
        </div>
      </div>
    </SocialLayout>
  );
}