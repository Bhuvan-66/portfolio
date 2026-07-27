import SectionTitle from "../Common/SectionTitle";
import Timeline from "./Timeline";

function Education() {
  return (
    <section
      id="education"
      className="max-w-6xl mx-auto py-32 px-6"
    >
      <SectionTitle
        title="Education"
        subtitle="My academic journey."
      />

      <Timeline />
    </section>
  );
}

export default Education;