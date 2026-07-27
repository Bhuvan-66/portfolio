import { motion } from "framer-motion";

function Button({
  children,
  href,
  variant = "primary",
  download = false,
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 font-medium transition-all duration-300";

  const styles = {
    primary:
      "bg-gradient-to-r from-cyan-500 to-blue-500 hover:scale-105",

    secondary:
      "border border-white/20 hover:bg-white/10",

    outline:
      "border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black",
  };

  if (href) {
    return (
      <motion.a
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        href={href}
        download={download}
        className={`${base} ${styles[variant]}`}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${base} ${styles[variant]}`}
    >
      {children}
    </motion.button>
  );
}

export default Button;