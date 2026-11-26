import { createFileRoute } from "@tanstack/react-router";
import {
  About,
  Benefits,
  Contact,
  Experience,
  Expertise,
  Footer,
  Header,
  Hero,
  Process,
  Projects,
  Services,
} from "@/components/portfolio/sections";
import { profile } from "@/lib/portfolio";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Mutaganda Elysee | Software Developer & Dynamics 365 Solutions Consultant" },
      {
        name: "description",
        content:
          "Mutaganda Elysee is a Software Developer and Solutions Consultant in Kigali, Rwanda, specializing in Dynamics 365, Power Platform, custom software development, and system integration.",
      },
      {
        property: "og:title",
        content: "Mutaganda Elysee | Software Developer & Solutions Consultant",
      },
      {
        property: "og:description",
        content:
          "From business challenges to working software. Dynamics 365, Power Platform, custom applications, and system integration in Kigali, Rwanda.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.title,
          email: profile.email,
          sameAs: [profile.github, profile.linkedin],
          address: { "@type": "PostalAddress", addressLocality: "Kigali", addressCountry: "RW" },
          knowsAbout: [
            "Microsoft Dynamics 365",
            "Microsoft Power Platform",
            "Custom Software Development",
            "System Integration",
          ],
        }),
      },
    ],
  }),
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Projects />
        <Process />
        <About />
        <Expertise />
        <Experience />
        <Benefits />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
