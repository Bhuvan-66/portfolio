function ProjectFilter({ current, setCurrent }) {

const filters=[
"All",
"React",
"Java",
"Python",
"Machine Learning"
];

return(

<div className="flex flex-wrap justify-center gap-4 mb-14">

{

filters.map(filter=>(

<button

key={filter}

onClick={()=>setCurrent(filter)}

className={`

px-5

py-2

rounded-full

transition

${
current===filter

?

"bg-cyan-500 text-white"

:

"bg-white/5 hover:bg-cyan-500"

}

`}

>

{filter}

</button>

))

}

</div>

)

}

export default ProjectFilter;