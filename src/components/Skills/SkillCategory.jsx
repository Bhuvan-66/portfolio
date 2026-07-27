import { motion } from "framer-motion";

import SkillCard from "./SkillCard";

function SkillCategory({ category }) {

return(

<motion.div

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:.5
}}

className="mb-16"

>

<h2
className="
text-2xl
font-bold
mb-8
text-cyan-400
">

{category.category}

</h2>

<div
className="
grid
md:grid-cols-2
gap-6
">

{

category.items.map(skill=>(

<SkillCard

key={skill.name}

skill={skill}

/>

))

}

</div>

</motion.div>

)

}

export default SkillCategory;