import { motion } from "framer-motion";

import { personal } from "../../data/personal";

function ProfileImage() {
  return (
    <motion.img
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: .6 }}
      viewport={{ once: true }}
      src={personal.image}
      alt={personal.name}
      className="
      w-80
      rounded-3xl
      border
      border-cyan-500/20
      shadow-2xl
      "
    />
  );
}

export default ProfileImage;