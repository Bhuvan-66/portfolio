import { motion } from "framer-motion";

function CertificateCard({ certificate }) {

return(

<motion.div

whileHover={{
y:-10
}}

className="
rounded-2xl
overflow-hidden
bg-white/5
border
border-white/10
">

<img

src={certificate.image}

alt={certificate.title}

className="
w-full
h-56
object-cover
"

/>

<div className="p-6">

<h2 className="text-xl font-bold">

{certificate.title}

</h2>

<p className="text-cyan-400 mt-2">

{certificate.issuer}

</p>

<p className="text-gray-400 mt-2">

{certificate.date}

</p>

<a

href={certificate.credential}

target="_blank"

className="
inline-block
mt-6
text-cyan-400
"

>

View Credential →

</a>

</div>

</motion.div>

)

}

export default CertificateCard;