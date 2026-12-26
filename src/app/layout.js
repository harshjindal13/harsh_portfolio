import { siteConfig } from "@/config/portfolio";
import { Agentation } from "agentation";
import { Inter } from "next/font/google";
import "@/styles/base.css";
import "@/styles/hero.css";
import "@/styles/section.css";
import "@/styles/about.css";
import "@/styles/experience.css";
import "@/styles/projects.css";
import "@/styles/achievements.css";
import "@/styles/skills.css";
import "@/styles/contact.css";
import "@/styles/footer.css";
import "@/styles/dock.css";
import "@/styles/reveal.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: [
    "Harsh Jindal",
    "Portfolio",
    "Full Stack Developer",
    "Backend Developer",
    "MERN",
    "Next.js",
    "AI Agents",
  ],
  authors: [{ name: siteConfig.name }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className={inter.className}>
        {children}
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
