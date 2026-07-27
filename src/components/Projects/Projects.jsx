import { useState } from "react";

import SectionTitle from "../Common/SectionTitle";

import ProjectCard from "./ProjectCard";

import ProjectFilter from "./ProjectFilter";

import { projects } from "../../data/projects";

function Projects(){

const [current,setCurrent]=useState("All");

const filtered=

current==="All"

?

projects

:

projects.filter(

project=>project.category===current

);

return(

<section

id="projects"

className="
py-32
max-w-7xl
mx-auto
px-6
"

>

<SectionTitle

title="Projects"

subtitle="Some of my recent work."

/>

<ProjectFilter

current={current}

setCurrent={setCurrent}

/>

<div

className="
grid
md:grid-cols-2
xl:grid-cols-3
gap-8
"

>

{

filtered.map(project=>(

<ProjectCard

key={project.id}

project={project}

/>

))

}

</div>

</section>

)

}

export default Projects;