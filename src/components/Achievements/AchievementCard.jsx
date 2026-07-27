import { motion } from "framer-motion";

function AchievementCard({ achievement }) {
  const Icon = achievement.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="
      relative
      rounded-3xl
      bg-white/5
      backdrop-blur-xl
      border
      border-white/10
      p-8
      overflow-hidden
      group
      "
    >
      {/* Background Glow */}
      <div
        className="
        absolute
        inset-0
        opacity-0
        group-hover:opacity-100
        transition
        duration-500
        bg-gradient-to-br
        from-cyan-500/10
        via-blue-500/5
        to-purple-500/10
        "
      />

      <div className="relative z-10">
        <div
          className={`
          w-16
          h-16
          rounded-2xl
          flex
          items-center
          justify-center
          bg-white/10
          ${achievement.color}
          `}
        >
          <Icon size={32} />
        </div>

        <h2 className="text-2xl font-bold mt-6">
          {achievement.title}
        </h2>

        <p className="text-gray-400 mt-4 leading-7">
          {achievement.description}
        </p>

        <div className="mt-6 inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400">
          {achievement.year}
        </div>
      </div>
    </motion.div>
  );
}

export default AchievementCard;