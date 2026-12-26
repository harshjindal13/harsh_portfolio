"use client";

import { Fragment, useRef, useState } from "react";
import ExternalLink from "@/components/ExternalLink";
import { codingProfiles, siteConfig, socialLinks } from "@/config/portfolio";

const SOCIAL_ORDER = ["github", "linkedin", "email"];

const PROFILE_ABBREVIATIONS = {
  Codeforces: "CF",
  LeetCode: "LC",
  CodeChef: "CC",
};

const HOVER_COLORS = {
  home: "#22d3ee",
  resume: "#a78bfa",
  github: "#ffffff",
  linkedin: "#0a66c2",
  email: "#ea4335",
  Codeforces: "#1f8acb",
  LeetCode: "#ffa116",
  CodeChef: "#c89f65",
};

const DEFAULT_HIGHLIGHT_COLOR = "#ffffff";

// The dock is drawn from these groups, with a separator between each
const homeItems = [
  { key: "home", label: "Home", href: "#home", icon: "fas fa-home" },
  {
    key: "resume",
    label: "Resume",
    href: siteConfig.resumeLink,
    icon: "fas fa-file-alt",
    external: true,
  },
];

const socialItems = SOCIAL_ORDER.map((platform) =>
  socialLinks.find((link) => link.platform === platform)
)
  .filter(Boolean)
  .map((link) => ({
    key: link.platform,
    label: link.label,
    href: link.url,
    icon: link.icon,
    external: link.platform !== "email",
  }));

const profileItems = codingProfiles.map((profile) => ({
  key: profile.platform,
  label: profile.platform,
  href: profile.url,
  text:
    PROFILE_ABBREVIATIONS[profile.platform] || profile.platform.slice(0, 2),
  title: `${profile.platform} — ${profile.rating}`,
  external: true,
}));

const dockGroups = [homeItems, socialItems, profileItems].filter(
  (group) => group.length > 0
);

function hexToRgba(hex, alpha) {
  const [r, g, b] = [1, 3, 5].map((start) =>
    parseInt(hex.slice(start, start + 2), 16)
  );
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function DockItem({ item, isActive, onEnter, onLeave }) {
  const Link = item.external ? ExternalLink : "a";
  const classNames = [
    "dockItem",
    item.text && "dockItemText",
    isActive && "isActive",
  ];

  return (
    <Link
      href={item.href}
      className={classNames.filter(Boolean).join(" ")}
      aria-label={item.label}
      title={item.title}
      style={isActive ? { color: HOVER_COLORS[item.key] } : undefined}
      onMouseEnter={(event) => onEnter(item.key, event.currentTarget)}
      onMouseLeave={onLeave}
    >
      {item.text ?? <i className={item.icon}></i>}
    </Link>
  );
}

export default function Navbar() {
  const dockRef = useRef(null);
  const [activeKey, setActiveKey] = useState(null);
  // Position of the glow that slides behind the hovered item
  const [highlight, setHighlight] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    color: DEFAULT_HIGHLIGHT_COLOR,
  });

  const handleEnter = (key, element) => {
    const itemRect = element.getBoundingClientRect();
    const dockRect = dockRef.current.getBoundingClientRect();

    setActiveKey(key);
    setHighlight({
      left: itemRect.left - dockRect.left,
      top: itemRect.top - dockRect.top,
      width: itemRect.width,
      height: itemRect.height,
      color: HOVER_COLORS[key] ?? DEFAULT_HIGHLIGHT_COLOR,
    });
  };

  // The position is kept so the glow fades out where it is
  const handleLeave = () => setActiveKey(null);

  const { color, ...position } = highlight;

  return (
    <nav className="dock" aria-label="Primary" ref={dockRef}>
      <span
        className="dockHighlight"
        aria-hidden="true"
        style={{
          ...position,
          opacity: activeKey ? 1 : 0,
          background: hexToRgba(color, 0.15),
          boxShadow: `0 0 12px ${hexToRgba(color, 0.25)}`,
        }}
      />
      {dockGroups.map((group, groupIndex) => (
        <Fragment key={group[0].key}>
          {groupIndex > 0 && <span className="dockSep" aria-hidden="true" />}
          {group.map((item) => (
            <DockItem
              key={item.key}
              item={item}
              isActive={activeKey === item.key}
              onEnter={handleEnter}
              onLeave={handleLeave}
            />
          ))}
        </Fragment>
      ))}
    </nav>
  );
}
