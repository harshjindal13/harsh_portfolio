"use client";

import { Fragment, useState } from "react";
import SmartLink from "@/components/SmartLink";
import {
  codingProfiles,
  emailLink,
  siteConfig,
  socialLinks,
} from "@/config/portfolio";

// Each group is separated from the next by a line
const groups = [
  [
    { label: "Home", href: "#home", icon: "fas fa-home", color: "#22d3ee" },
    {
      label: "Resume",
      href: siteConfig.resumeLink,
      icon: "fas fa-file-alt",
      color: "#a78bfa",
    },
  ],
  [...socialLinks, emailLink],
  codingProfiles.map((profile) => ({
    ...profile,
    title: `${profile.label} — ${profile.rating}`,
  })),
].filter((group) => group.length > 0);

export default function Dock() {
  // The glow that slides behind the hovered item
  const [glow, setGlow] = useState();

  const showGlow = ({ currentTarget: item }) =>
    setGlow({
      left: item.offsetLeft,
      top: item.offsetTop,
      width: item.offsetWidth,
      height: item.offsetHeight,
      "--color": item.style.getPropertyValue("--color"),
      opacity: 1,
    });

  // The position is kept so the glow fades out where it is
  const hideGlow = () => setGlow((current) => ({ ...current, opacity: 0 }));

  return (
    <nav className="dock" aria-label="Primary">
      <span className="dockGlow" aria-hidden="true" style={glow} />
      {groups.map((group, index) => (
        <Fragment key={group[0].label}>
          {index > 0 && <span className="dockSep" aria-hidden="true" />}
          {group.map(({ label, href, title, icon, abbr, color }) => (
            <SmartLink
              key={label}
              href={href}
              className="dockItem"
              style={{ "--color": color }}
              aria-label={label}
              title={title}
              onMouseEnter={showGlow}
              onMouseLeave={hideGlow}
            >
              {icon ? <i className={icon} aria-hidden="true" /> : abbr}
            </SmartLink>
          ))}
        </Fragment>
      ))}
    </nav>
  );
}
