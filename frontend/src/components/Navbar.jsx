export default function Navbar({ title }) {
  return (
    <div className="w-full bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-cyan-400">{title}</h1>
      <span className="text-sm text-slate-300">Cyberbullying Detection System</span>
    </div>
  );
}
