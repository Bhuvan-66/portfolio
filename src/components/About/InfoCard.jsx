import { motion } from "framer-motion";

function InfoCard({ title, value }) {
  return (

    <motion.div

      whileHover={{
        scale:1.05
      }}

      className="
      rounded-2xl
      bg-white/5
      backdrop-blur-lg
      border
      border-white/10
      p-6
      "
    >

      <h4 className="text-gray-400">

        {title}

      </h4>

      <p className="mt-2 font-semibold">

        {value}

      </p>

    </motion.div>

  );
}

export default InfoCard;