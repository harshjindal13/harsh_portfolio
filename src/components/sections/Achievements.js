import ExternalLink from "@/components/ExternalLink";
import { achievements } from "@/config/portfolio";

export default function Achievements() {
  return (
    <section id="achievements" className="section reveal">
      <h2 className="sectionTitle">Achievements</h2>
      <div className="achList">
        {achievements.map((achievement) => (
          <div key={achievement.title} className="achItem">
            <div className="achRank">{achievement.rank}</div>
            <div className="achBody">
              <div className="achTitle">{achievement.title}</div>
              <div className="achDesc">{achievement.desc}</div>
              {achievement.link && (
                <ExternalLink
                  href={achievement.link}
                  className="achLink"
                >
                  {achievement.linkText} →
                </ExternalLink>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
