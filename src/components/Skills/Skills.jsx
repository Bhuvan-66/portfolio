import SectionTitle from "../Common/SectionTitle";

import { skills } from "../../data/skills";

import SkillCategory from "./SkillCategory";

function Skills(){

return(

<section

id="skills"

className="
py-32
max-w-7xl
mx-auto
px-6
"

>

<SectionTitle

title="My Skills"

subtitle="Technologies I use to build modern applications."

/>

{

skills.map(category=>(

<SkillCategory

key={category.category}

category={category}

/>

))

}

</section>

)

}

export default Skills;