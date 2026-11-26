import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Braces,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  GitBranch,
  Github,
  GraduationCap,
  Image,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Network,
  Send,
  ShieldCheck,
  Users,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  experience,
  inquiryServices,
  navigation,
  prepareInquiry,
  profile,
  projects,
  services,
  skills,
  steps,
  type Inquiry,
} from "@/lib/portfolio";
import { ProjectVisual, TechnologyScene, TechnologyStrip } from "./visuals";
import avatarAsset from "@/assets/mutaganda-elysee-avatar.png.asset.json";

const serviceIcons = {
  crm: Users,
  power: Zap,
  code: Braces,
  integration: Network,
  consulting: Lightbulb,
};
export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -60% 0px", threshold: 0 },
    );
    for (const [, id] of navigation) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <a href="#home" className="brand" aria-label="Mutaganda Elysee home">
          <span className="brand-mark" aria-hidden="true">
            <img src={avatarAsset.url} alt="" className="brand-photo" />
          </span>
          <span>
            Mutaganda Elysee<span className="text-primary">.</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>
              {label}
            </a>
          ))}
        </nav>
        <Button asChild variant="hero" className="header-cta">
          <a href="#contact">
            Let’s Talk <ArrowUpRight size={14} />
          </a>
        </Button>
        <Button
          variant="heroOutline"
          size="icon"
          className="mobile-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
export function Hero() {
  return (
    <>
      <section id="home" className="hero">
        <div className="site-container hero-inner">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              {profile.availability}
            </div>
            <div className="hero-eyebrow">
              MUTAGANDA ELYSEE · SOFTWARE DEVELOPER & SOLUTIONS CONSULTANT
            </div>
            <h1>
              Turning business
              <br className="hidden lg:block" /> challenges into
              <br className="hidden lg:block" /> <span>working software</span>
              <br className="hidden lg:block" /> solutions.
            </h1>
            <p className="hero-description">
              I help businesses build better systems, automate operations, connect applications, and
              transform ideas into practical technology solutions.
            </p>
            <div className="hero-actions">
              <Button asChild variant="hero">
                <a href="#contact">
                  Discuss a Project <ArrowUpRight />
                </a>
              </Button>
              <Button asChild variant="heroOutline">
                <a href="#projects">
                  Explore My Work <ArrowDown />
                </a>
              </Button>
            </div>
            <div className="hero-location">
              <MapPin size={12} />
              Based in Kigali, Rwanda <span className="mx-1">·</span> Working across borders
            </div>
          </div>
          <TechnologyScene />
        </div>
      </section>
      <TechnologyStrip />
    </>
  );
}
function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-intro">{description}</p>}
    </div>
  );
}
export function Services() {
  return (
    <section id="services" className="section">
      <div className="site-container">
        <SectionHeading
          eyebrow="What I can help you build"
          title="Technology that solves real business problems."
          description="From the first idea to the final implementation, I build practical solutions that help your business work smarter."
        />
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon as keyof typeof serviceIcons];
            return (
              <article className="service-card" key={service.title}>
                <div className="service-card-top">
                  <div className="service-icon">
                    <Icon size={21} />
                  </div>
                  <span className="service-number">0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <details>
                  <summary>Explore capabilities</summary>
                  <ul className="capabilities">
                    {service.capabilities.map((c) => (
                      <li key={c}>
                        <Check size={13} />
                        {c}
                      </li>
                    ))}
                  </ul>
                </details>
              </article>
            );
          })}
          <div className="service-callout">
            <MessageSquare size={25} className="text-primary mb-5" />
            <h3>
              Have a challenge.
              <br />
              Not sure where to start?
            </h3>
            <p>Let’s understand the problem and find the right way forward.</p>
            <Button asChild variant="hero">
              <a href="#contact">
                Let’s Discuss It <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Projects() {
  return (
    <section id="projects" className="section section-soft">
      <div className="site-container">
        <SectionHeading
          eyebrow="Selected work"
          title="Built to understand. Engineered to solve."
          description="Selected software engineering projects that demonstrate programming fundamentals, systems thinking, and hands-on problem solving."
        />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <ProjectVisual id={project.id} />
              <div className="project-content">
                <div className="project-category">{project.category}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-actions">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost">
                        Explore project <ArrowUpRight />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-h-[85vh] overflow-y-auto w-[calc(100%-32px)]">
                      <DialogHeader>
                        <DialogTitle>{project.title}</DialogTitle>
                        <DialogDescription>
                          Personal software engineering training project
                        </DialogDescription>
                      </DialogHeader>
                      <div className="case-study-body">
                        <div className="case-study-type">{project.category}</div>
                        <p>{project.details}</p>
                        <h4>Technical concepts demonstrated</h4>
                        <ul>
                          {project.concepts.map((concept) => (
                            <li key={concept}>{concept}</li>
                          ))}
                        </ul>
                        <p className="mt-5 text-xs">
                          The card visual is an illustrative representation, not a screenshot of a
                          completed client application.
                        </p>
                        <Button asChild className="mt-5">
                          <a href={project.repo} target="_blank" rel="noreferrer">
                            View Source Code <Github />
                          </a>
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="ghost" asChild>
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} source on GitHub`}
                    >
                      <Github size={14} />
                      Source
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="github-more">
          <Button variant="outline" asChild>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github />
              More on GitHub <ArrowUpRight />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
export function Process() {
  return (
    <section id="process" className="section process-section">
      <div className="site-container">
        <SectionHeading
          eyebrow="How I work"
          title="From an idea to an implemented solution."
          description="Great software starts with understanding the problem. A clear, collaborative process keeps the solution aligned with your business."
        />
        <div className="process-grid">
          {steps.map(([title, description], index) => (
            <div className="process-step" key={title}>
              <div className="step-number">0{index + 1}</div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function About() {
  return (
    <section id="about" className="section">
      <div className="site-container">
        <div className="about-grid">
          <div className={`portrait-placeholder ${profile.photoUrl ? 'portrait-loaded' : ''}`}>
            {profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt="Mutaganda Elysee"
                className="portrait-image"
                loading="lazy"
              />
            ) : (
              <>
                <span className="portrait-monogram">ME.</span>
                <span className="photo-label">
                  <Image size={12} />
                  Professional photo forthcoming
                </span>
              </>
            )}
            <div className="portrait-label">
              <strong>Mutaganda Elysee</strong>
              <span>Software Developer & Solutions Consultant</span>
            </div>
          </div>
          <div className="about-copy">
            <div className="eyebrow">The person behind the solutions</div>
            <h2>A developer who understands technology — and the problems it needs to solve.</h2>
            <p>
              I’m Mutaganda Elysee, a software developer and technology professional with a
              background in Electronics and Telecommunication Engineering and professional
              experience in Microsoft Dynamics 365 and enterprise business applications.
            </p>
            <p>
              My work combines custom development, business application customization, system
              integration, and technical problem-solving. I work with C#, JavaScript, Power
              Automate, Power Apps, and Dataverse to turn requirements into practical solutions.
            </p>
            <p>
              Working with global enterprise customers and progressing into technical leadership has
              taught me to bridge the gap between engineering teams and business needs.
            </p>
            <blockquote className="about-quote">
              “How can technology solve this problem in the most practical and effective way?”
            </blockquote>
            <div className="about-links">
              <Button asChild variant="link" className="p-0">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin />
                  Connect on LinkedIn <ArrowUpRight />
                </a>
              </Button>
              {profile.cvUrl && (
                <Button asChild variant="link" className="p-0">
                  <a href={profile.cvUrl} download="Mutaganda_Elysee_CV.pdf">
                    <Download />
                    View My CV
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
        <div className="education-row">
          <div className="education-item">
            <GraduationCap size={23} />
            <div>
              <strong>BSc in Electronics & Telecommunication Engineering</strong>
              <p>
                University of Rwanda · College of Science and Technology
                <br />
                2018–2023
              </p>
            </div>
          </div>
          <div className="education-item">
            <Code2 size={23} />
            <div>
              <strong>ALX Software Engineering Program</strong>
              <p>
                2023 · C, Python, REST APIs, MySQL, Linux, Git,
                <br />
                debugging, and software engineering fundamentals
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Expertise() {
  return (
    <section className="section section-soft" id="expertise">
      <div className="site-container">
        <SectionHeading
          eyebrow="Technical expertise"
          title="The right tools. A solution-first mindset."
          description="A practical toolkit spanning Microsoft business applications, custom development, integration, and infrastructure."
        />
        <div className="skills-grid">
          {skills.map(([title, tools]) => (
            <div key={title} className="skill-group">
              <h3>{title}</h3>
              <div className="skill-tags">
                {tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="site-container">
        <SectionHeading
          eyebrow="Professional experience"
          title="Enterprise challenges. Real-world experience."
          description="A progression from hands-on engineering to technical leadership, supporting complex Microsoft business application environments."
        />
        <div className="experience-layout">
          <div>
            <div className="experience-company">Teknowledge</div>
            <p className="experience-partner">Microsoft Technology Partner</p>
            <span className="experience-label">
              <BriefcaseBusiness size={12} />
              Engineering → Technical leadership
            </span>
          </div>
          <div className="experience-list">
            {experience.map((role) => (
              <article key={role.title} className="experience-entry">
                <h3>{role.title}</h3>
                <p className="subtitle">{role.subtitle}</p>
                <ul>
                  {role.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
        <div className="metrics">
          <div className="metric">
            <strong>
              700<span className="inline! text-primary! text-3xl!">+</span>
            </strong>
            <span>
              Enterprise Dynamics 365
              <br />
              production incidents resolved
            </span>
          </div>
          <div className="metric">
            <strong>
              300<span className="inline! text-primary! text-3xl!">+</span>
            </strong>
            <span>
              Complex Microsoft Engineering
              <br />
              escalations managed
            </span>
          </div>
          <div className="metric">
            <strong>8</strong>
            <span>
              Engineers led and supported
              <br />
              as Deputy Technical Lead
            </span>
          </div>
        </div>
        <div className="awards">
          <span>
            <Award size={16} />
            Outstanding Engineer Achievement
          </span>
          <span>
            <Award size={16} />
            Best Performer Award
          </span>
          <span>Recognition for engineering contribution and customer support performance.</span>
        </div>
      </div>
    </section>
  );
}
export function Benefits() {
  const items = [
    {
      icon: Lightbulb,
      title: "Business understanding",
      text: "The problem comes first. Technology follows. I focus on what your business actually needs.",
    },
    {
      icon: ShieldCheck,
      title: "Enterprise experience",
      text: "Hands-on experience with complex environments where reliability and production requirements matter.",
    },
    {
      icon: GitBranch,
      title: "Problem-solving mindset",
      text: "Investigate, find the root cause, evaluate the options, and deliver a practical solution.",
    },
    {
      icon: Workflow,
      title: "End-to-end thinking",
      text: "From discovery to deployment and continuous improvement, the complete lifecycle matters.",
    },
  ];
  return (
    <section className="section section-soft">
      <div className="site-container">
        <SectionHeading
          eyebrow="Why work with me"
          title="More than writing code. Delivering solutions."
        />
        <div className="benefits-grid">
          {items.map((item) => (
            <div className="benefit" key={item.title}>
              <item.icon size={24} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Contact() {
  const [status, setStatus] = useState<{ text: string; error: boolean } | null>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "");
    const inquiry: Inquiry = {
      name: get("name"),
      email: get("email"),
      company: get("company"),
      service: get("service"),
      description: get("description"),
      budget: get("budget"),
      website: get("website"),
    };
    const result = prepareInquiry(inquiry, profile.email);
    if ("error" in result) {
      setStatus({ text: result.error, error: true });
      return;
    }
    window.location.href = result.href;
    setStatus({
      text: "Your inquiry is prepared. If your email app opened, send the draft there to complete your inquiry. Otherwise, email me directly using the address on this page.",
      error: false,
    });
  }
  return (
    <section id="contact" className="section">
      <div className="site-container contact-grid">
        <div className="contact-copy">
          <div className="eyebrow">Let’s build something useful</div>
          <h2>
            Have an idea?
            <br />
            Let’s make it work<span className="text-primary">.</span>
          </h2>
          <p>
            Whether you need a CRM implementation, a custom business application, workflow
            automation, or connected systems, let’s talk about what you want to achieve.
          </p>
          <p>
            You don’t need all the technical answers. Bring your challenge, your requirements, or
            your idea. We’ll explore the right way forward.
          </p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              <Mail size={17} />
              {profile.email}
            </a>
            <span>
              <MapPin size={17} />
              {profile.location}
            </span>
          </div>
          <div className="contact-socials">
            <Button asChild size="icon" variant="outline">
              <a
                href={profile.github}
                aria-label="GitHub profile"
                title="GitHub"
                target="_blank"
                rel="noreferrer"
              >
                <Github />
              </a>
            </Button>
            <Button asChild size="icon" variant="outline">
              <a
                href={profile.linkedin}
                aria-label="LinkedIn profile"
                title="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin />
              </a>
            </Button>
          </div>
        </div>
        <form className="inquiry-form" onSubmit={submit}>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="name">Full name *</label>
              <input
                id="name"
                name="name"
                placeholder="Your name"
                autoComplete="name"
                required
                maxLength={120}
              />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email address *</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                required
                maxLength={254}
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="company">
              Company or organization <span>(optional)</span>
            </label>
            <input
              name="company"
              id="company"
              placeholder="Your company"
              autoComplete="organization"
              maxLength={150}
            />
          </div>
          <div className="form-field">
            <label htmlFor="service">What do you need help with? *</label>
            <select id="service" name="service" required defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              {inquiryServices.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="description">Tell me about your project *</label>
            <textarea
              id="description"
              name="description"
              placeholder="What are you looking to build, improve, or solve?"
              required
              maxLength={4000}
            />
          </div>
          <div className="form-field">
            <label htmlFor="budget">
              Preferred budget <span>(optional)</span>
            </label>
            <input
              id="budget"
              name="budget"
              placeholder="Your budget range and currency"
              maxLength={100}
            />
          </div>
          <div className="spam-field" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input name="website" id="website" tabIndex={-1} autoComplete="off" />
          </div>
          <Button type="submit" className="w-full h-11">
            Prepare Project Inquiry <Send />
          </Button>
          <p className="form-note">
            Opens a pre-filled draft in your email app. Your inquiry is only sent when you send the
            email.
          </p>
          {status && (
            <p
              role={status.error ? "alert" : "status"}
              className={`form-status ${status.error ? "error" : ""}`}
            >
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="site-container">
        <div className="footer-top">
          <div>
            <a href="#home" className="footer-title">
              Mutaganda Elysee<span className="text-primary">.</span>
            </a>
            <p className="footer-description">
              Software Developer & Solutions Consultant
              <br />
              Building practical technology solutions for real-world business challenges.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation
              .filter(([label]) => label !== "Home")
              .map(([label, id]) => (
                <a key={id} href={`#${id}`}>
                  {label}
                </a>
              ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Mutaganda Elysee. All rights reserved.</span>
          <div className="footer-socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={15} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
