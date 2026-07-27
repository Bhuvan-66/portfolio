

import SectionTitle from "../Common/SectionTitle";
import ProfileImage from "./ProfileImage";

import AboutCard from "./AboutCard";

import InfoCard from "./InfoCard";

import { personal } from "../../data/personal";

function About() {

  return (

<section
id="about"
className="py-32 px-6 max-w-7xl mx-auto"
>

<SectionTitle

title="About Me"

subtitle="A short introduction about myself."

/>

<div
className="
grid
lg:grid-cols-2
gap-16
items-center
"
>

<ProfileImage/>

<AboutCard/>

</div>

<div
className="
grid
sm:grid-cols-2
lg:grid-cols-3
gap-6
mt-20
"
>

<InfoCard
title="Location"
value={personal.location}
/>

<InfoCard
title="College"
value={personal.college}
/>

<InfoCard
title="Degree"
value={personal.degree}
/>

<InfoCard
title="CGPA"
value={personal.cgpa}
/>

<InfoCard
title="Languages"
value={personal.languages.join(", ")}
/>

<InfoCard
title="Projects"
value={personal.projects}
/>

</div>

</section>

  );

}

export default About;