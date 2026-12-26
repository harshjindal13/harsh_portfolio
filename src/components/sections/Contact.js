import ExternalLink from "@/components/ExternalLink";
import { contactInfo, socialLinks } from "@/config/portfolio";

// The address has its own row, built from contactInfo
const profileLinks = socialLinks.filter((link) => link.platform !== "email");

// "https://www.github.com/name" -> "github.com/name"
const displayUrl = (url) => url.replace(/^https:\/\/(www\.)?/, "");

export default function Contact() {
  return (
    <section id="contact" className="section reveal">
      <h2 className="sectionTitle">Contact</h2>
      <div className="sectionLead bookCallLead">
        <p>Got a project, idea, or just want to chat? Let&apos;s connect.</p>
      </div>

      <div className="contactList">
        <a href={`mailto:${contactInfo.email}`} className="contactRow">
          <i className="fas fa-envelope contactIcon"></i>
          <span>{contactInfo.email}</span>
        </a>
        {profileLinks.map((link) => (
          <ExternalLink
            key={link.platform}
            href={link.url}
            className="contactRow"
          >
            <i className={`${link.icon} contactIcon`}></i>
            <span>{displayUrl(link.url)}</span>
          </ExternalLink>
          ))}
      </div>
    </section>
  );
}
