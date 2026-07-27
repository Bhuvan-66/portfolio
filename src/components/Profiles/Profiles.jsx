import SectionTitle from "../Common/SectionTitle";

import { profiles } from "../../data/profiles";

import ProfileCard from "./ProfileCard";

function Profiles(){

return(

<section

id="profiles"

className="
py-32
max-w-7xl
mx-auto
px-6
"

>

<SectionTitle

title="Coding Profiles"

subtitle="Connect with me through my coding platforms."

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

profiles.map(profile=>(

<ProfileCard

key={profile.id}

profile={profile}

/>

))

}

</div>

</section>

)

}

export default Profiles;