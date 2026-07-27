import { motion } from "framer-motion";

import SectionTitle from "../Common/SectionTitle";

import ContactInfo from "./ContactInfo.jsx";

import ContactForm from "./ContactForm.jsx";

function Contact(){

return(

<section

id="contact"

className="
py-32
px-6
max-w-7xl
mx-auto
"

>

<SectionTitle

title="Get In Touch"

subtitle="Have a question or want to work together? Let's connect."

/>

<div

className="
grid
lg:grid-cols-2
gap-10
"

>

<motion.div

initial={{opacity:0,x:-50}}

whileInView={{opacity:1,x:0}}

transition={{duration:.5}}

viewport={{once:true}}

>

<ContactInfo/>

</motion.div>

<motion.div

initial={{opacity:0,x:50}}

whileInView={{opacity:1,x:0}}

transition={{duration:.5}}

viewport={{once:true}}

>

<ContactForm/>

</motion.div>

</div>

</section>

)

}

export default Contact;