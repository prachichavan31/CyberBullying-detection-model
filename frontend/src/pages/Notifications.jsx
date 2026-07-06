import SocialLayout from "../components/SocialLayout";

export default function Notifications() {
  const notifications = [
    "alex liked your post.",
    "sophia started following you.",
    "kevin commented: Amazing shot!",
    "olivia mentioned you in a comment.",
    "mason shared your post.",
  ];

  return (
    <SocialLayout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="border rounded-2xl border-slate-200 dark:border-slate-800 p-6">
          <h2 className="text-2xl font-bold mb-6">Notifications</h2>

          <div className="space-y-4">
            {notifications.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SocialLayout>
  );
}