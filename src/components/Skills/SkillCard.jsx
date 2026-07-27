import SkillProgress from "./SkillProgress";

function SkillCard({ skill }) {

return(

<div
className="
bg-white/5
rounded-xl
border
border-white/10
p-5
hover:scale-105
transition
duration-300
">

<div className="flex justify-between">

<div className="flex gap-3 items-center">

<span className="text-2xl">

{skill.icon}

</span>

<h3>

{skill.name}

</h3>

</div>

<p>

{skill.level}%

</p>

</div>

<div className="mt-4">

<SkillProgress level={skill.level}/>

</div>

</div>

)

}

export default SkillCard;