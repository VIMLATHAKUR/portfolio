"use client";

import Image from "next/image";
import { useState } from "react";

const profile = {
  name: "Vimla Thakur",
  title: "Frontend React Developer",
  location: "Pune, Maharashtra",
  phone: "8982651233",
  email: "vtsingh1233@gmail.com",
  github: "https://github.com/VIMLATHAKUR",
  linkedin: "https://www.linkedin.com/in/vimla-thakur/",
  resumeUrl: "/VimlaResume.pdf", // Replace with your PDF once added to public/
  headline:
    "React frontend developer with 3+ years of experience building scalable, high-performance web applications in SaaS environments.",
  summary:
    "I specialize in React, Redux, TypeScript, and performance tuning—shipping reliable, user-focused features at speed. I partner closely with product, UX, and backend teams to deliver clean, resilient interfaces.",
};

const projects = [
  {
    name: "Reporting Cost Optimizer",
    timeframe: "Dice.tech • 2024",
    stack: ["React", "TypeScript", "Redux", "GraphQL"],
    impact: [
      "Automated detection of unused/empty reports, reducing infra costs by 80%+.",
      "Refactored report workflows with reusable components, improving load times by 20%.",
      "Hardened data-fetching paths, cutting GraphQL-related failures by ~30%.",
    ],
  },
  {
    name: "Finance Dashboard Modernization",
    timeframe: "Dice.tech • 2023",
    stack: ["React", "TypeScript", "Design Systems"],
    impact: [
      "Built shared UI libraries to standardize dashboards and accelerate delivery.",
      "Removed redundancy and improved render performance, netting a 15% uplift.",
      "Partnered with UX/product to streamline workflows for corporate spend insights.",
    ],
  },
  {
    name: "Weather Wise",
    timeframe: "Personal • 2022",
    stack: ["React", "OpenWeather API", "CSS Modules"],
    impact: [
      "Delivered real-time, location-aware weather with clean UX and quick lookups.",
      "Integrated OpenWeather API with resilient error handling and loading states.",
    ],
  },
];

const experience = [
  {
    role: "Software Development Engineer",
    company: "Dice.tech • Pune",
    period: "Jun 2022 – Present",
    bullets: [
      "Built and maintained React + Redux + TypeScript apps, improving load times by 20%.",
      "Automated pruning of unused reports, reducing reporting infra costs by 80%+.",
      "Optimized GraphQL integrations to cut API failures by 30% and improve reliability.",
      "Introduced reusable UI components and shared libraries to speed delivery and consistency.",
      "Modernized finance dashboards, removing redundant code and delivering a 15% perf gain.",
      "Led Jest/Mocha/Enzyme coverage improvements, lowering production bugs by 30%.",
    ],
  },
  {
    role: "Software Development Engineer (Intern)",
    company: "Gopaani • Indore",
    period: "Nov 2021 – May 2022",
    bullets: [
      "Developed responsive, cross-device UI components to improve usability and consistency.",
      "Lifted time-on-site by ~10% via UX refinements and faster interactions.",
      "Contributed to architecture discussions that improved system efficiency.",
    ],
  },
  {
    role: "Developer (Freelance)",
    company: "Pihu Care",
    period: "Feb 2020 – Mar 2020",
    bullets: [
      "Shipped a React Native + Expo mobile app enabling at-home salon booking flows.",
      "Designed smooth, minimal UI that improved booking completion and usability.",
    ],
  },
];

const skills = [
  {
    label: "Frontend",
    items: [
      "React",
      "React Native",
      "Redux",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind",
      "Bootstrap",
    ],
  },
  {
    label: "APIs & Data",
    items: ["GraphQL", "REST", "JSON", "SQL"],
  },
  {
    label: "Quality & Testing",
    items: ["Jest", "Mocha", "Enzyme", "Performance Optimization"],
  },
  {
    label: "Tooling & Workflow",
    items: ["Git", "GitLab", "Jira", "Babel", "Postman"],
  },
];

const blogPosts = [
  {
    title: "How I Cut Reporting Infra Costs by 80%",
    tags: ["React", "TypeScript", "Automation"],
    summary:
      "Lessons from automating unused-report detection, including guardrails, observability, and rollout safety.",
  },
  {
    title: "Making Dashboards Faster with Reusable UI",
    tags: ["Performance", "Design Systems"],
    summary:
      "Refactoring finance dashboards into shared components to improve render performance and delivery speed.",
  },
  {
    title: "Hardening Data Fetching with GraphQL",
    tags: ["GraphQL", "Reliability"],
    summary:
      "Reducing API failures by instrumenting error paths, retries, and schema-first collaboration.",
  },
];

function Tag({ children }) {
  return (
    <span className="rounded-full bg-blue-900/50 px-3 py-1 text-xs font-semibold text-blue-100 ring-1 ring-blue-500/40">
      {children}
    </span>
  );
}

function Section({ title, subtitle, children }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/50 p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
      <div className="mb-4 flex flex-col gap-1">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        {subtitle ? (
          <p className="text-sm text-slate-300">{subtitle}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Failed to send. Please try again.");
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong.");
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label text-slate-200">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="form-control bg-slate-800 text-white border-slate-700"
            placeholder="Your name"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label text-slate-200">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className="form-control bg-slate-800 text-white border-slate-700"
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label className="form-label text-slate-200">Message</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={4}
          className="form-control bg-slate-800 text-white border-slate-700"
          placeholder="Tell me about your project or role..."
        />
      </div>
      <div className="d-flex align-items-center gap-3">
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn btn-primary px-4 py-2 fw-semibold shadow"
        >
          {status === "loading" ? "Sending..." : "Send message"}
        </button>
        {status === "success" && (
          <span className="text-sm text-emerald-300">
            Thanks! I’ll reply soon.
          </span>
        )}
        {status === "error" && (
          <span className="text-sm text-rose-300">{error}</span>
        )}
      </div>
    </form>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="container mx-auto px-4 py-12 space-y-10">
        <header className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-[0_30px_120px_-60px_rgba(0,0,0,0.9)] backdrop-blur">
          <div className="row g-4 align-items-center">
            <div className="col-lg-8 space-y-4">
              <div className="d-inline-flex align-items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-200 ring-1 ring-blue-500/30">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                Open to frontend roles • Pune • Remote/Hybrid
              </div>
              <div className="d-flex flex-wrap align-items-center gap-3">
                <h1 className="text-3xl md:text-4xl font-bold text-white m-0">
                  {profile.name}
                </h1>
                <Tag>{profile.title}</Tag>
              </div>
              <p className="text-lg text-slate-200 leading-7">{profile.headline}</p>
              <p className="text-slate-300 leading-7">{profile.summary}</p>
              <div className="d-flex flex-wrap gap-3">
                <a
                  className="btn btn-primary fw-semibold px-4"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download CV
                </a>
                <a
                  className="btn btn-outline-light fw-semibold px-4"
                  href={`mailto:${profile.email}`}
                >
                  Email me
                </a>
                <a
                  className="btn btn-outline-info fw-semibold px-4"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  className="btn btn-outline-secondary fw-semibold px-4"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
              <div className="d-flex flex-wrap gap-4 text-sm text-slate-300">
                <span>📍 {profile.location}</span>
                <span>📞 {profile.phone}</span>
                <span>✉️ {profile.email}</span>
              </div>
            </div>
            <div className="col-lg-4 d-flex justify-content-lg-end">
              <div className="relative h-56 w-56 overflow-hidden rounded-4 border border-white/15 shadow-lg">
                <Image
                  src="/WhatsApp Image 2025-05-14 at 15.11.53.jpeg"
                  alt="Vimla Thakur headshot"
                  fill
                  className="object-cover"
                  sizes="224px"
                  priority
                />
              </div>
            </div>
          </div>
        </header>

        <div className="row g-4">
          <div className="col-lg-8 space-y-4">
            <Section title="Featured Projects" subtitle="Impactful work and experiments">
              <div className="space-y-4">
                {projects.map((project) => (
                  <div
                    key={project.name}
                    className="rounded-2xl border border-white/10 bg-slate-800/50 p-5 shadow-inner"
                  >
                    <div className="d-flex flex-wrap justify-content-between gap-2">
                      <div>
                        <h3 className="m-0 text-lg font-semibold text-white">
                          {project.name}
                        </h3>
                        <p className="m-0 text-sm text-slate-300">
                          {project.timeframe}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <Tag key={tech}>{tech}</Tag>
                        ))}
                      </div>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm text-slate-200">
                      {project.impact.map((item) => (
                        <li key={item} className="d-flex gap-2">
                          <span className="mt-1 inline-block h-2 w-2 rounded-full bg-blue-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Blog" subtitle="Writing on performance, reliability, and UI craft">
              <div className="row g-3">
                {blogPosts.map((post) => (
                  <div className="col-md-6" key={post.title}>
                    <div className="h-100 rounded-2xl border border-white/10 bg-slate-800/60 p-4">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {post.tags.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                      <h4 className="text-base font-semibold text-white mb-2">
                        {post.title}
                      </h4>
                      <p className="text-sm text-slate-300 mb-0 leading-6">
                        {post.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <div className="col-lg-4 space-y-4">
            <Section title="Experience" subtitle="SaaS, dashboards, and UI systems">
              <div className="space-y-4">
                {experience.map((job) => (
                  <div key={job.role} className="rounded-xl bg-slate-800/60 p-4">
                    <div className="d-flex flex-column gap-1">
                      <h3 className="text-base font-semibold text-white m-0">
                        {job.role}
                      </h3>
                      <p className="m-0 text-sm text-slate-300">{job.company}</p>
                      <p className="m-0 text-xs text-slate-400">{job.period}</p>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm text-slate-200">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="d-flex gap-2">
                          <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Skills" subtitle="React-focused, full lifecycle">
              <div className="space-y-3">
                {skills.map((skill) => (
                  <div key={skill.label} className="rounded-xl bg-slate-800/50 p-3">
                    <p className="text-sm font-semibold text-white mb-2">
                      {skill.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item) => (
                        <Tag key={item}>{item}</Tag>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Contact" subtitle="Let’s build performant products together">
              <ContactForm />
            </Section>
          </div>
        </div>

        <footer className="text-center text-sm text-slate-400 pb-4">
          <div className="flex justify-center gap-3">
            <a href={profile.github} className="hover:text-blue-200" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <span className="text-slate-600">•</span>
            <a href={profile.linkedin} className="hover:text-blue-200" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span className="text-slate-600">•</span>
            <a href={`mailto:${profile.email}`} className="hover:text-blue-200">
              Email
            </a>
          </div>
          <p className="mt-2">
            Built with Next.js, Tailwind, and Bootstrap • Deployed on Vercel
          </p>
        </footer>
      </div>
    </div>
  );
}
