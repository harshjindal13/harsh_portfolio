import { aboutStats, education, siteConfig } from "@/config/portfolio";

export default function About() {
  return (
    <section id="about" className="section reveal">
      <h2 className="sectionTitle">About</h2>
      <div className="sectionLead">
        <p>{siteConfig.about}</p>
      </div>

      {education.map((item) => (
        <div key={item.institution} className="eduCard">
          <div className="eduIcon" aria-hidden="true">
            <i className="fas fa-graduation-cap"></i>
          </div>
          <div className="eduBody">
            <div className="eduInstitution">{item.institution}</div>
            <div className="eduDegree">{item.degree}</div>
            <div className="eduMeta">{item.duration}</div>
          </div>
        </div>
      ))}

      <div className="aboutStats">
        {aboutStats.map((stat, i) => {
          const inner = (
            <>
              <span className="statNumber">{stat.number}</span>
              <span className="statLabel">{stat.label}</span>
            </>
          );
          return stat.link ? (
            <a
              key={i}
              href={stat.link}
              target="_blank"
              rel="noopener noreferrer"
              className="statCard"
            >
              {inner}
            </a>
          ) : (
            <div key={i} className="statCard">
              {inner}
            </div>
          );
        })}
      </div>

    </section>
  );
}
