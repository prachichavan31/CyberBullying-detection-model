import { useState } from "react";
import API from "../api/axios";
import SocialLayout from "../components/SocialLayout";
import StoryViewer from "../components/StoryViewer";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  X,
} from "lucide-react";

export default function InstagramDemo() {
  const emojiList = ["😍", "🔥", "😂", "❤️", "👏", "😎", "😊", "👍", "🎉", "🥰"];

  const [showWarning, setShowWarning] = useState(false);
  const [warningText, setWarningText] = useState("");
  const [activeStory, setActiveStory] = useState(null);

  const [stories] = useState([
    { name: "you", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9" },
    { name: "alex", image: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d" },
    { name: "sophia", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
    { name: "kevin", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e" },
  ]);

  const [posts, setPosts] = useState([
    {
      id: 1,
      username: "naturegram",
      location: "Mountain View",
      avatar: "N",
      image: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
      caption: "Golden hour vibes.",
      likes: 128,
      commentsCount: 3,
      shareCount: 12,
      liked: false,
      saved: false,
      comments: [
        { username: "alex", text: "Amazing shot!" },
        { username: "sophia", text: "So beautiful 😍" },
        { username: "kevin", text: "Looks awesome!" },
      ],
      input: "",
      showEmoji: false,
      heartBurst: false,
    },
    {
      id: 2,
      username: "travelwithme",
      location: "Paris",
      avatar: "T",
      image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a",
      caption: "City lights and late night walks.",
      likes: 245,
      commentsCount: 2,
      shareCount: 20,
      liked: false,
      saved: false,
      comments: [
        { username: "olivia", text: "Dream place ❤️" },
        { username: "mason", text: "Lovely click!" },
      ],
      input: "",
      showEmoji: false,
      heartBurst: false,
    },
  ]);

  const updatePost = (postId, updater) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? updater(p) : p)));
  };

  const toggleLike = (postId) => {
    updatePost(postId, (post) => ({
      ...post,
      liked: !post.liked,
      likes: post.liked ? post.likes - 1 : post.likes + 1,
    }));
  };

  const toggleSave = (postId) => {
    updatePost(postId, (post) => ({ ...post, saved: !post.saved }));
  };

  const toggleEmojiPicker = (postId) => {
    updatePost(postId, (post) => ({ ...post, showEmoji: !post.showEmoji }));
  };

  const addEmoji = (postId, emoji) => {
    updatePost(postId, (post) => ({ ...post, input: post.input + emoji }));
  };

  const handleInputChange = (postId, value) => {
    updatePost(postId, (post) => ({ ...post, input: value }));
  };

  const handleDoubleClickLike = (postId) => {
    updatePost(postId, (post) => ({
      ...post,
      liked: true,
      likes: post.liked ? post.likes : post.likes + 1,
      heartBurst: true,
    }));

    setTimeout(() => {
      updatePost(postId, (post) => ({ ...post, heartBurst: false }));
    }, 700);
  };

  const postComment = async (postId) => {
    const current = posts.find((p) => p.id === postId);
    if (!current || !current.input.trim()) return;

    try {
      const textToPost = current.input;

      const res = await API.post("/instagram/demo-comment", {
        comment: textToPost,
      });

      if (res.data.allowed) {
        updatePost(postId, (post) => ({
          ...post,
          comments: [...post.comments, { username: "you", text: textToPost }],
          commentsCount: post.commentsCount + 1,
          input: "",
          showEmoji: false,
        }));
      } else {
        setWarningText("Comment blocked due to cyberbullying detection.");
        setShowWarning(true);
      }
    } catch (err) {
      console.error("Instagram demo error:", err);
      setWarningText(err.response?.data?.detail || "Failed to process comment");
      setShowWarning(true);
    }
  };

  return (
    <SocialLayout>
      <StoryViewer story={activeStory} onClose={() => setActiveStory(null)} />

      {showWarning && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-6 max-w-md w-full shadow-2xl animate-fadeIn">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-red-400">⚠ Warning</h2>
              <button onClick={() => setShowWarning(false)}>
                <X className="w-5 h-5 text-slate-400 hover:text-white" />
              </button>
            </div>
            <p className="text-slate-200">{warningText}</p>
            <button
              onClick={() => setShowWarning(false)}
              className="mt-5 w-full bg-red-500 hover:bg-red-600 py-2 rounded-xl font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-3 sm:px-6 py-6">
        <div className="max-w-2xl mx-auto">
          <div className="border rounded-2xl border-slate-200 dark:border-slate-800 p-4 mb-6 overflow-x-auto">
            <div className="flex gap-4 min-w-max">
              {stories.map((story, index) => (
                <button key={index} onClick={() => setActiveStory(story)} className="flex flex-col items-center text-xs">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-sm font-bold text-white">
                      {story.name[0].toUpperCase()}
                    </div>
                  </div>
                  <span className="mt-2 text-slate-500 dark:text-slate-300">{story.name}</span>
                </button>
              ))}
            </div>
          </div>

          {posts.map((post) => (
            <div key={post.id} className="border rounded-2xl border-slate-200 dark:border-slate-800 overflow-hidden mb-8">
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                    <div className="w-full h-full rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
                      {post.avatar}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{post.username}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{post.location}</p>
                  </div>
                </div>
                <MoreHorizontal className="w-5 h-5" />
              </div>

              <div className="relative" onDoubleClick={() => handleDoubleClickLike(post.id)}>
                <img src={post.image} alt="post" className="w-full h-[420px] sm:h-[500px] object-cover" />
                {post.heartBurst && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <Heart className="w-24 h-24 fill-white text-white opacity-90 animate-pingOnce" />
                  </div>
                )}
              </div>

              <div className="px-4 pt-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-4">
                    <button onClick={() => toggleLike(post.id)}>
                      <Heart className={`w-7 h-7 ${post.liked ? "fill-red-500 text-red-500" : ""}`} />
                    </button>
                    <MessageCircle className="w-7 h-7" />
                    <div className="relative">
                      <Send className="w-7 h-7" />
                      <span className="absolute -top-2 -right-3 text-[10px] bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded-full">
                        {post.shareCount}
                      </span>
                    </div>
                  </div>
                  <button onClick={() => toggleSave(post.id)}>
                    <Bookmark className={`w-7 h-7 ${post.saved ? "fill-current" : ""}`} />
                  </button>
                </div>

                <p className="font-semibold text-sm mt-3">{post.likes} likes</p>

                <p className="text-sm mt-2">
                  <span className="font-semibold mr-2">{post.username}</span>
                  {post.caption}
                </p>

                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                  View all {post.commentsCount} comments
                </p>

                <div className="mt-3 space-y-2 max-h-40 overflow-y-auto pr-1">
                  {post.comments.map((c, i) => (
                    <div key={i} className="text-sm">
                      <span className="font-semibold mr-2">{c.username}</span>
                      <span>{c.text}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 border-t border-slate-200 dark:border-slate-800 py-4">
                  <div className="flex items-center gap-2 mb-2">
                    <button onClick={() => toggleEmojiPicker(post.id)} className="text-xl">😊</button>
                    {post.showEmoji && (
                      <div className="flex flex-wrap gap-2 bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2">
                        {emojiList.map((emoji, index) => (
                          <button key={index} onClick={() => addEmoji(post.id, emoji)} className="text-xl">
                            {emoji}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      className="flex-1 bg-transparent outline-none text-sm"
                      placeholder="Add a comment..."
                      value={post.input}
                      onChange={(e) => handleInputChange(post.id, e.target.value)}
                    />
                    <button onClick={() => postComment(post.id)} className="text-cyan-400 font-semibold text-sm">
                      Post
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SocialLayout>
  );
}