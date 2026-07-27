import { useState } from "react";
import { Send } from "lucide-react";

function ContactForm() {

const [form,setForm]=useState({

name:"",
email:"",
subject:"",
message:""

});

const [success,setSuccess]=useState(false);

function handleChange(e){

setForm({

...form,

[e.target.name]:e.target.value

})

}

function handleSubmit(e){

e.preventDefault();

setSuccess(true);

setTimeout(()=>{

setSuccess(false);

setForm({

name:"",
email:"",
subject:"",
message:""

})

},2500)

}

return(

<form

onSubmit={handleSubmit}

className="
rounded-3xl
bg-white/5
backdrop-blur-xl
border
border-white/10
p-10
"

>

<h2 className="text-3xl font-bold mb-8">

Send Message

</h2>

<div className="space-y-5">

<input

name="name"

placeholder="Your Name"

value={form.name}

onChange={handleChange}

required

className="w-full rounded-xl bg-transparent border border-white/20 p-4 focus:border-cyan-400 outline-none"

/>

<input

type="email"

name="email"

placeholder="Email"

value={form.email}

onChange={handleChange}

required

className="w-full rounded-xl bg-transparent border border-white/20 p-4 focus:border-cyan-400 outline-none"

/>

<input

name="subject"

placeholder="Subject"

value={form.subject}

onChange={handleChange}

required

className="w-full rounded-xl bg-transparent border border-white/20 p-4 focus:border-cyan-400 outline-none"

/>

<textarea

rows={6}

name="message"

placeholder="Message"

value={form.message}

onChange={handleChange}

required

className="w-full rounded-xl bg-transparent border border-white/20 p-4 resize-none focus:border-cyan-400 outline-none"

/>

</div>

<button

type="submit"

className="
mt-8
w-full
rounded-xl
py-4
font-semibold
bg-gradient-to-r
from-cyan-500
to-blue-600
hover:scale-[1.02]
transition
flex
justify-center
items-center
gap-3
"

>

<Send size={18}/>

Send Message

</button>

{

success&&(

<p className="text-green-400 mt-5">

✅ Message Sent Successfully (Frontend Demo)

</p>

)

}

</form>

)

}

export default ContactForm;