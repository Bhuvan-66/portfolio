import { motion } from "framer-motion";

function SkillProgress({ level }) {
  return (

<div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">

<motion.div

initial={{width:0}}

whileInView={{width:`${level}%`}}

viewport={{once:true}}

transition={{
duration:1
}}

className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"

/>

</div>

  );
}

export default SkillProgress;