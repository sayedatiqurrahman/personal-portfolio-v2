import type { Metadata } from "next";
import { Fragment } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Certificates from "@/components/Certificates";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FAB from "@/components/FAB";
import { getProfile, getRoles, getProjects, getSkills, getExperience, getEducation, getCertificates, getAchievements, getReviews, getTerminalInfo } from "@/lib/db";
import { parseSectionOrder, type SectionKey } from "@/lib/sections";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();

  const description = profile.tagline || profile.bio || `${profile.name} - Full Stack Developer`;

  return {
    title: `${profile.name || "Portfolio"} | Full Stack Developer`,
    description,
    openGraph: {
      title: `${profile.name || "Portfolio"} | Full Stack Developer`,
      description: `Sayed Atiqur Rahman (Atiq) — Full Stack Developer. ${description}`,
      url: "/",
      images: [{ url: "https://images.pexels.com/photos/38513711/pexels-photo-38513711.jpeg", width: 1200, height: 630, alt: "Sayed Atiqur Rahman - Full Stack Developer Portfolio" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${profile.name || "Portfolio"} | Full Stack Developer`,
      description: `Sayed Atiqur Rahman (Atiq) — Full Stack Developer. ${description}`,
      images: [{ url: "https://images.pexels.com/photos/38513711/pexels-photo-38513711.jpeg", width: 1200, height: 630, alt: "Sayed Atiqur Rahman - Full Stack Developer Portfolio" }],
    },
  };
}

export default async function Home() {
  const [profile, roles, projects, skills, experience, education, certificates, achievements, reviews, terminalInfo] = await Promise.all([
    getProfile(),
    getRoles(),
    getProjects(),
    getSkills(),
    getExperience(),
    getEducation(),
    getCertificates(),
    getAchievements(),
    getReviews(),
    getTerminalInfo(),
  ]);

  const sectionOrder = parseSectionOrder(profile.sectionOrder);
  const experienceLayout = profile.experienceLayout === "double" ? "double" : "single";

  const sections: Record<SectionKey, JSX.Element> = {
    about: <About profile={profile} />,
    experience: <Experience experience={experience} layout={experienceLayout} />,
    skills: <Skills skills={skills} />,
    projects: <Projects projects={projects} />,
    education: <Education education={education} />,
    certificates: <Certificates certificates={certificates} />,
    achievements: <Achievements achievements={achievements} />,
    reviews: <Reviews reviews={reviews} />,
    contact: <Contact email={profile.email} />,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: [
      profile.shortName,
      "Atiq",
      "Atiqur",
      "Atiqur Rahman",
      "Sayed Atiqur Rahman",
    ].filter(Boolean),
    description: profile.tagline || profile.bio,
    image: "https://images.pexels.com/photos/38512418/pexels-photo-38512418.jpeg?w=800",
    url: "https://atiq.is-a.dev",
    sameAs: [
      profile.github,
      profile.linkedin,
      profile.twitter,
    ].filter(Boolean),
    email: profile.email,
    jobTitle: "Full Stack Developer",
    knowsAbout: ["MERN Stack", "TypeScript", "React", "Next.js", "Node.js", "Web Development"],
    worksFor: {
      "@type": "Person",
      name: "Sayed Atiqur Rahman",
    },
    additionalName: "Atiq",
    familyName: "Rahman",
    givenName: "Sayed Atiqur",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="terminal-scanlines" />
      <Header profile={profile} />
      <main id="home" className="pt-24 min-h-screen">
        <Hero profile={profile} roles={roles} terminalInfo={terminalInfo} />
        {sectionOrder.map((key) => (
          <Fragment key={key}>{sections[key]}</Fragment>
        ))}
      </main>
      <Footer profile={profile} />
      <FAB />
    </>
  );
}
