"use client";

import { contactInfo, socialLinks } from "@/config/portfolio";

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
        {socialLinks
          .filter((link) => link.platform !== "email")
          .map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contactRow"
            >
              <i className={`${link.icon} contactIcon`}></i>
              <span>{link.url.replace(/^https:\/\/(www\.)?/, "")}</span>
            </a>
          ))}
      </div>
    </section>
  );
}
