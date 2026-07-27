import { education } from "../../data/education";
import EducationCard from "./EducationCard";

function Timeline() {
  return (
    <div className="relative border-l-2 border-cyan-500 pl-10 space-y-10">
      {education.map((item) => (
        <div key={item.id} className="relative">
          <div className="absolute -left-[49px] top-6 w-5 h-5 rounded-full bg-cyan-400" />
          <EducationCard item={item} />
        </div>
      ))}
    </div>
  );
}

export default Timeline;