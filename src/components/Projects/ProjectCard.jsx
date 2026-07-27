import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

function ProjectCard({ project }) {

return(

<div

className="
rounded-2xl
overflow-hidden
bg-white/5
border
border-white/10
hover:-translate-y-3
transition-all
duration-300
"

>

<img

src={project.image}

alt={project.title}

className="
w-full
h-56
object-cover
"

/>

<div className="p-6">

<h2 className="text-2xl font-bold">

{project.title}

</h2>

<p className="text-gray-400 mt-4">

{project.description}

</p>

<div className="flex flex-wrap gap-2 mt-6">

{

project.technologies.map(tech=>(

<span

key={tech}

className="
px-3
py-1
rounded-full
bg-cyan-500/20
text-cyan-400
text-sm
"

>

{tech}

</span>

))

}

</div>

<ul className="mt-6 space-y-2">

{

project.features.map(feature=>(

<li key={feature}>

✓ {feature}

</li>

))

}

</ul>

<div className="flex gap-4 mt-8">

<a

href={project.github}

target="_blank"

className="flex items-center gap-2"

>

<FaGithub/>

Github

</a>

<a

href={project.demo}

target="_blank"

className="flex items-center gap-2"

>

<FiExternalLink/>

Demo

</a>

</div>

</div>

</div>

)

}

export default ProjectCard;