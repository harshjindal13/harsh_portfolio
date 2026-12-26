import { skillCategories } from "@/config/portfolio";
import { skillIconSlugs } from "@/config/skillIcons";

export default function Skills() {
  return (
    <section id="skills" className="section reveal">
      <h2 className="sectionTitle">Skills</h2>
      <div className="skillsList">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="skillRow">
            <div className="skillRowTitle">{cat.title}</div>
            <div className="skillTags">
              {cat.skills.map((skill) => {
                const slug = skillIconSlugs[skill];
                return (
                  <span key={skill}>
                    {slug && (
                      <img
                        className="skillIcon"
                        src={`https://cdn.simpleicons.org/${slug}/ffffff`}
                        alt=""
                        aria-hidden="true"
                      />
                    )}
                    {skill}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
