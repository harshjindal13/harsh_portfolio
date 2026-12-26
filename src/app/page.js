import {
  About,
  Achievements,
  Contact,
  Experience,
  Footer,
  Hero,
  Navbar,
  Projects,
  ScrollReveal,
  Skills,
} from "@/components";

export default function Home() {
  return (
    <div className="page">
      <main className="container">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Achievements />
        <Skills />
        <Contact />
        <Footer />
      </main>
      <Navbar />
      <ScrollReveal />
    </div>
  );
}
