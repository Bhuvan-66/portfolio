import { motion } from "framer-motion";

function EducationCard({ item }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6"
    >
      <h3 className="text-2xl font-bold">{item.title}</h3>

      <p className="text-cyan-400 mt-2">{item.institute}</p>

      <p className="text-gray-400 mt-2">{item.duration}</p>

      <p className="mt-2">{item.score}</p>

      <p className="mt-4 text-gray-400 leading-7">
        {item.description}
      </p>
    </motion.div>
  );
}

export default EducationCard;