import { motion } from "framer-motion";

function Background() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, -60, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute w-72 h-72 bg-blue-500 rounded-full blur-[120px] opacity-30 top-20 left-20"
      />

      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 70, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute w-80 h-80 bg-purple-500 rounded-full blur-[120px] opacity-30 bottom-10 right-10"
      />
    </>
  );
}

export default Background;