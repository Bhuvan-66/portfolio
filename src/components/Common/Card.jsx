function Card({ children, className = "" }) {
  return (
    <div
      className={`
      rounded-3xl
      bg-white/5
      backdrop-blur-xl
      border
      border-white/10
      shadow-xl
      p-6
      transition-all
      duration-300
      hover:border-cyan-500/30
      ${className}
      `}
    >
      {children}
    </div>
  );
}

export default Card;