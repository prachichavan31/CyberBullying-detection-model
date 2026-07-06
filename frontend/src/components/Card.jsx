import { motion } from "framer-motion";

export default function Card({ title, icon, onClick, color = "from-cyan-500 to-blue-600" }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      onClick={onClick}
      className={`cursor-pointer rounded-2xl bg-gradient-to-r ${color} p-6 shadow-lg`}
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold">{title}</h3>
    </motion.div>
  );
}
