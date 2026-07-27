import { motion } from "framer-motion";

function SectionTitle({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >
      <h2 className="text-4xl md:text-5xl font-bold">

        {title}

      </h2>

      <div className="w-24 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"/>

      <p className="text-gray-400 mt-6">

        {subtitle}

      </p>

    </motion.div>
  );
}

export default SectionTitle;