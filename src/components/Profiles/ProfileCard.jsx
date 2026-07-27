import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

function ProfileCard({ profile }) {

const Icon = profile.icon;
<Icon className="text-4xl text-cyan-400" />
return (

<motion.a

href={profile.link}

target="_blank"

rel="noopener noreferrer"

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

whileHover={{
y:-8,
scale:1.03
}}

transition={{
duration:.4
}}

viewport={{
once:true
}}

className="
block
relative
overflow-hidden
rounded-3xl
bg-white/5
backdrop-blur-xl
border
border-white/10
p-8
group
"

>

<div
className="
absolute
inset-0
opacity-0
group-hover:opacity-100
transition
duration-500
bg-gradient-to-br
from-cyan-500/10
to-purple-500/10
"
/>

<div className="relative z-10">

<div
className={`
w-16
h-16
rounded-2xl
flex
items-center
justify-center
bg-white/10
${profile.color}
`}
>

<Icon size={34}/>

</div>

<h2 className="text-2xl font-bold mt-6">

{profile.title}

</h2>

<p className="text-cyan-400 mt-2">

{profile.username}

</p>

<p className="text-gray-400 leading-7 mt-5">

{profile.description}

</p>

<div className="mt-6">

<span
className="
px-4
py-2
rounded-full
bg-cyan-500/10
text-cyan-400
"
>

{profile.stats}

</span>

</div>

<div
className="
flex
items-center
gap-2
mt-8
text-cyan-400
font-semibold
"
>

Visit Profile

<ExternalLink size={18}/>

</div>

</div>

</motion.a>

)

}

export default ProfileCard;