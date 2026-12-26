import { siteConfig } from "@/config/portfolio";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="heroMain">
        <div className="heroAvatar">
          <img src="/harsh.jpg" alt={siteConfig.name} width={400} height={400} />
        </div>
        <div className="heroText">
          <p className="heroName">Hey, I&apos;m {siteConfig.name.split(" ")[0]}</p>
          <p className="heroTagline">{siteConfig.tagline}</p>
        </div>
      </div>
      <div className="heroActions">
        <a
          href={siteConfig.resumeLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Resume"
          title="Resume"
          className="heroResume"
        >
          <i className="fas fa-file-alt" style={{ fontSize: "1.25rem" }}></i>
        </a>
      </div>
    </section>
  );
}
