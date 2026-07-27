import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import { contact } from "../../data/contact";

import SocialIcons from "./SocialIcons.jsx";

function ContactInfo() {

  return (

<div
className="
rounded-3xl
bg-white/5
backdrop-blur-xl
border
border-white/10
p-10
h-full
">

<h2 className="text-4xl font-bold">

Let's Connect

</h2>

<p
className="
text-gray-400
mt-6
leading-8
"
>

I'm currently looking for internships,
freelance opportunities,
and exciting software development projects.

Feel free to reach out!

</p>

<div className="mt-10 space-y-8">

<div className="flex gap-5 items-center">

<Mail className="text-cyan-400"/>

<span>

{contact.email}

</span>

</div>

<div className="flex gap-5 items-center">

<Phone className="text-cyan-400"/>

<span>

{contact.phone}

</span>

</div>

<div className="flex gap-5 items-center">

<MapPin className="text-cyan-400"/>

<span>

{contact.location}

</span>

</div>

</div>

<SocialIcons/>

</div>

  );

}

export default ContactInfo;