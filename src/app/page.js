import Dock from "@/components/Dock";
import SmartLink from "@/components/SmartLink";
import {
  aboutStats,
  achievements,
  education,
  emailLink,
  experiences,
  projects,
  siteConfig,
  skillCategories,
  socialLinks,
} from "@/config/portfolio";
import { skillIconSlugs } from "@/config/skillIcons";

function Section({ id, title, children }) {
  return (
    <section id={id} className="section reveal">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

// Badge text for a company without a logo
function initials(company) {
  const words = company.replace(/[–-]/g, " ").split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return company.slice(0, 3);
}

// "https://www.github.com/name" -> "github.com/name"
const displayUrl = (url) => url.replace(/^(mailto:|https:\/\/(www\.)?)/, "");

export default function Home() {
  return (
    <>
      <main>
        <section id="home" className="hero">
          <div className="heroMain">
            <img className="heroAvatar" src="/harsh.jpg" alt={siteConfig.name} />
            <div className="grow">
              <p className="heroName">
                Hey, I&apos;m {siteConfig.name.split(" ")[0]}
              </p>
              <p className="heroTagline">{siteConfig.tagline}</p>
            </div>
          </div>
          <SmartLink
            href={siteConfig.resumeLink}
            className="heroResume"
            aria-label="View Resume"
            title="Resume"
          >
            <i className="fas fa-file-alt" aria-hidden="true" />
          </SmartLink>
        </section>

        <Section id="about" title="About">
          <p className="lead">{siteConfig.about}</p>

          {education.map(({ institution, degree, duration }) => (
            <div key={institution} className="card edu">
              <div className="eduIcon">
                <i className="fas fa-graduation-cap" aria-hidden="true" />
              </div>
              <div className="grow">
                <div className="eduInstitution">{institution}</div>
                <div className="eduDegree">{degree}</div>
                <div className="eduMeta">{duration}</div>
              </div>
            </div>
          ))}

          <div className="stats">
            {aboutStats.map(({ number, label, link }) => {
              const Stat = link ? SmartLink : "div";

              return (
                <Stat key={label} href={link} className="card stat">
                  <span className="statNumber">{number}</span>
                  <span className="statLabel">{label}</span>
                </Stat>
              );
            })}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="stack experience">
            {experiences.map((job) => (
              <div key={`${job.company}-${job.role}`} className="job">
                <div className="jobBadge">
                  {job.logo ? (
                    <img src={job.logo} alt={`${job.company} logo`} />
                  ) : (
                    initials(job.company)
                  )}
                </div>
                <div className="grow">
                  <div className="jobHeader">
                    <div>
                      <div className="jobCompany">{job.company}</div>
                      <div className="jobRole">{job.role}</div>
                    </div>
                    {job.duration && (
                      <div className="jobDuration">{job.duration}</div>
                    )}
                  </div>
                  {job.type && <div className="jobType">{job.type}</div>}
                  {job.tech && <div className="jobTech">{job.tech}</div>}
                  <ul className="stack jobPoints">
                    {/* Points may contain HTML, such as links */}
                    {job.points.map((point) => (
                      <li
                        key={point}
                        dangerouslySetInnerHTML={{ __html: point }}
                      />
                    ))}
                  </ul>
                  {(job.proofLink || job.githubLink) && (
                    <div className="jobLinks">
                      {job.proofLink && (
                        <SmartLink href={job.proofLink}>
                          <i className="fas fa-external-link-alt" />{" "}
                          {job.githubLink ? "Live" : "View"}
                        </SmartLink>
                      )}
                      {job.githubLink && (
                        <SmartLink href={job.githubLink}>
                          <i className="fab fa-github" /> GitHub
                        </SmartLink>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="stack">
            {projects.map(
              ({ title, description, tech, liveLink, githubLink }) => (
                <article key={title} className="card project">
                  <div className="projectHeader">
                    <h3>{title}</h3>
                    <div className="projectLinks">
                      {liveLink && (
                        <SmartLink
                          href={liveLink}
                          aria-label={`${title} live site`}
                          title="Live site"
                        >
                          <i
                            className="fas fa-external-link-alt"
                            aria-hidden="true"
                          />
                        </SmartLink>
                      )}
                      {githubLink && (
                        <SmartLink
                          href={githubLink}
                          aria-label={`${title} source on GitHub`}
                          title="GitHub"
                        >
                          <i className="fab fa-github" aria-hidden="true" />
                        </SmartLink>
                      )}
                    </div>
                  </div>
                  <p>{description}</p>
                  <div className="tags">
                    {tech.map((name) => (
                      <span key={name}>{name}</span>
                    ))}
                  </div>
                </article>
              )
            )}
          </div>
        </Section>

        <Section id="achievements" title="Achievements">
          <div className="stack achievements">
            {achievements.map(({ rank, title, desc, link, linkText }) => (
              <div key={title} className="achievement">
                <div className="achRank">{rank}</div>
                <div className="grow">
                  <div className="achTitle">{title}</div>
                  <div className="achDesc">{desc}</div>
                  {link && (
                    <SmartLink href={link} className="achLink">
                      {linkText} →
                    </SmartLink>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="stack">
            {skillCategories.map(({ title, skills }) => (
              <div key={title} className="skillRow">
                <div className="skillRowTitle">{title}</div>
                <div className="tags">
                  {skills.map((skill) => (
                    <span key={skill}>
                      {skillIconSlugs[skill] && (
                        <img
                          src={`https://cdn.simpleicons.org/${skillIconSlugs[skill]}/ffffff`}
                          alt=""
                        />
                      )}
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <p className="lead contactLead">
            Got a project, idea, or just want to chat? Let&apos;s connect.
          </p>
          <div className="stack contactList">
            {[emailLink, ...socialLinks].map(({ label, href, icon }) => (
              <SmartLink key={label} href={href} className="card contactRow">
                <i className={icon} aria-hidden="true" />
                <span>{displayUrl(href)}</span>
              </SmartLink>
            ))}
          </div>
        </Section>

        <footer>
          © {new Date().getFullYear()} {siteConfig.name}
        </footer>
      </main>
      <Dock />
    </>
  );
}
