import SectionTitle from "../Common/SectionTitle";
import AchievementCard from "./AchievementCard";
import { achievements } from "../../data/achievements";

function Achievements() {
  return (
    <section
      id="achievements"
      className="py-32 px-6 max-w-7xl mx-auto"
    >
      <SectionTitle
        title="Achievements"
        subtitle="Milestones, certifications, and accomplishments throughout my journey."
      />

      <div
        className="
        grid
        sm:grid-cols-2
        lg:grid-cols-3
        gap-8
        "
      >
        {achievements.map((achievement) => (
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
          />
        ))}
      </div>
    </section>
  );
}

export default Achievements;