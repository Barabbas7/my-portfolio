"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import Container from "@/components/ui/Container";
import { motion } from "framer-motion";

interface Project {
  number: string;
  featured: boolean;
  type: "Personal" | "Company";
  company?: string;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
}

const projects: Project[] = [
  {
    number: "01",
    featured: true,
    type: "Company",
    company: "Kifiya Financial Technology",
    title: "MTNS (Multi-Tenant Notification System)",
    description:
      "An enterprise control plane and notification delivery platform that enables organizations to onboard multiple client tenants, configure and prioritize multi-channel provider gateways (SMS, Email, In-App, and WhatsApp), author localized message templates, and reliably dispatch, monitor, and retry high-volume notifications with automated failover and live delivery analytics.",
    tags: ["Next.js", "React", "Tailwind CSS", "OAuth 2.0"],
    github: "#",
    live: "#",
  },
  {
    number: "02",
    featured: false,
    type: "Company",
    company: "Kifiya Financial Technology",
    title: "EUPI (Ethiopian Unified Payment Interface)",
    description:
      "A national-scale open banking gateway that unifies Ethiopia's fragmented banking ecosystem into a single interoperable switch by binding Fayda National Digital ID with real-time multi-bank balance discovery (AIS), smart-routed instant payments (PIS), and a secure OAuth 2.0 developer ecosystem.",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Python",
      "FastAPI",
      "Redis",
      "Docker",
    ],
    github: "https://github.com/Ethiopian-Unified-Payment-Interface",
    live: "#",
  },
  {
    number: "03",
    featured: false,
    type: "Personal",
    title: "FarmWise",
    description:
      "A smart agriculture mobile app that helps farmers make better farming decisions using climate forecasts, market insights, and personalized crop planning.",
    tags: ["Flutter", "Next.js", "PostgreSQL", "Weather API"],
    github: "#",
    live: "#",
  },
  {
    number: "04",
    featured: false,
    type: "Personal",
    title: "ParkIT",
    description:
      "A Flutter-based smart parking management application powered by Firebase to monitor parking space occupancy in real time and provide live availability updates to users and administrators.",
    tags: ["Flutter", "Firebase", "Rest API", "Google Maps API"],
    github: "#",
    live: "#",
  },
  {
    number: "05",
    featured: false,
    type: "Personal",
    title: "Blog Mastery",
    description:
      "An E-book website for downloading a free E-book. This website has a light, business-like design. ",
    tags: ["Bootstrap", "JavaScript", "Vercel", "Formspree"],
    github: "#",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="Projects"
      className="py-24"
      style={{ borderTop: "1px solid rgba(77,179,255,0.06)" }}
    >
      <Container>
        <ScrollReveal>
          <p
            className="font-mono text-xs tracking-widest uppercase mb-3"
            style={{ color: "var(--color-amber)" }}
          >
            Selected work
          </p>
          <h2
            className="font-display font-semibold text-4xl mb-12"
            style={{
              color: "var(--color-near-white)",
              letterSpacing: "-0.02em",
            }}
          >
            Projects
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, index) => {
            const hasLive = Boolean(
              project.live &&
                project.live !== "#" &&
                project.live.trim() !== "",
            );
            const hasGithub = Boolean(
              project.github &&
                project.github !== "#" &&
                project.github.trim() !== "",
            );

            return (
              <ScrollReveal
                key={project.number}
                delay={index * 0.1}
                className={project.featured ? "md:col-span-2" : ""}
              >
                <motion.div
                  className="relative rounded-xl p-6 h-full flex flex-col justify-between"
                  style={{
                    background: "var(--color-navy-mid)",
                    border: "1px solid rgba(77,179,255,0.1)",
                  }}
                  whileHover={{
                    scale: 1.02,
                    borderColor: "rgba(77,179,255,0.4)",
                    transition: { duration: 0.2 },
                  }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    e.currentTarget.style.background = `
      radial-gradient(200px circle at ${x}px ${y}px,
      rgba(77,179,255,0.06),
      transparent 60%),
      var(--color-navy-mid)
    `;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "var(--color-navy-mid)";
                  }}
                >
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(77,179,255,0.06) 0%, transparent 70%)",
                    }}
                  />
                  <div className="relative z-10 w-full flex flex-col h-full">
                    {/* Top Bar: Number on Left, Badge on Far Right */}
                    <div className="flex items-center justify-between gap-2 mb-4 w-full">
                      <p
                        className="font-mono text-xs tracking-widest opacity-70"
                        style={{ color: "var(--color-cyan)" }}
                      >
                        {project.number} {project.featured && "— Featured"}
                      </p>

                      {/* Project Type Badge */}
                      <span
                        className="font-mono text-[10px] px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5"
                        style={{
                          background:
                            project.type === "Company"
                              ? "rgba(240, 146, 30, 0.12)"
                              : "rgba(77, 179, 255, 0.08)",
                          border:
                            project.type === "Company"
                              ? "1px solid rgba(240, 146, 30, 0.35)"
                              : "1px solid rgba(77, 179, 255, 0.25)",
                          color:
                            project.type === "Company"
                              ? "var(--color-amber)"
                              : "var(--color-cyan)",
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{
                            background:
                              project.type === "Company"
                                ? "var(--color-amber)"
                                : "var(--color-cyan)",
                          }}
                        />
                        {project.company ? project.company : project.type}
                      </span>
                    </div>

                    {/* Body: 2-columns if featured, 1-column otherwise */}
                    <div
                      className={
                        project.featured
                          ? "grid md:grid-cols-2 gap-6 items-center"
                          : "flex flex-col h-full justify-between"
                      }
                    >
                      <div className="h-full flex flex-col justify-between">
                        <div>
                          <h3
                            className="font-display font-semibold text-lg mb-2"
                            style={{ color: "var(--color-near-white)" }}
                          >
                            {project.title}
                          </h3>
                          <p
                            className="text-sm leading-relaxed mb-4"
                            style={{ color: "var(--color-chrome)" }}
                          >
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="font-mono text-xs px-2 py-1 rounded"
                                style={{
                                  background: "rgba(77,179,255,0.08)",
                                  border: "1px solid rgba(77,179,255,0.15)",
                                  color: "var(--color-ice)",
                                }}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Action Links (Live demo & GitHub) */}
                        <div className="flex items-center justify-between w-full pt-2">
                          {/* Live Demo */}
                          {hasLive && project.live ? (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} live demo (opens in a new tab)`}
                              className="inline-flex items-center gap-1 text-xs font-display transition-opacity duration-150 hover:opacity-70"
                              style={{
                                color: "var(--color-cyan)",
                                textDecoration: "none",
                              }}
                            >
                              <span>Live demo</span>
                              <span className="text-xs leading-none">↗</span>
                            </a>
                          ) : (
                            <span
                              className="inline-flex items-center gap-1 text-xs font-display select-none transition-opacity duration-150"
                              title="Live demo is unavailable or internal"
                              style={{
                                color: "var(--color-chrome)",
                                opacity: 0.35,
                                cursor: "not-allowed",
                              }}
                            >
                              <span>Live demo</span>
                              <span className="text-xs leading-none opacity-50">
                                ↗
                              </span>
                            </span>
                          )}

                          {/* GitHub */}
                          {hasGithub && project.github ? (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
                              className="inline-flex items-center gap-1 text-xs font-display transition-opacity duration-150 hover:opacity-70"
                              style={{
                                color: "var(--color-cyan)",
                                textDecoration: "none",
                              }}
                            >
                              <span>GitHub</span>
                              <span className="text-xs leading-none">↗</span>
                            </a>
                          ) : (
                            <span
                              className="inline-flex items-center gap-1 text-xs font-display select-none transition-opacity duration-150"
                              title="Source code is private or confidential"
                              style={{
                                color: "var(--color-chrome)",
                                opacity: 0.35,
                                cursor: "not-allowed",
                              }}
                            >
                              <span>GitHub</span>
                              <span className="text-xs leading-none opacity-50">
                                ↗
                              </span>
                            </span>
                          )}
                        </div>
                      </div>

                      {project.featured && (
                        <div
                          className="rounded-lg h-36 flex items-center justify-center w-full"
                          style={{
                            background: "var(--color-navy-deep)",
                            border: "1px solid rgba(77,179,255,0.08)",
                          }}
                        >
                          <span
                            className="font-mono text-xs"
                            style={{ color: "rgba(77,179,255,0.3)" }}
                          >
                            [ live preview ]
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
