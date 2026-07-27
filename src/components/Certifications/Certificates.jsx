import SectionTitle from "../Common/SectionTitle";

import CertificateCard from "./CertificateCard";

import { certificates } from "../../data/certificates";

function Certificates(){

return(

<section

id="certificates"

className="
max-w-7xl
mx-auto
py-32
px-6
"

>

<SectionTitle

title="Certifications"

subtitle="Courses and professional certifications."

/>

<div

className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
"

>

{

certificates.map(certificate=>(

<CertificateCard

key={certificate.id}

certificate={certificate}

/>

))

}

</div>

</section>

)

}

export default Certificates;