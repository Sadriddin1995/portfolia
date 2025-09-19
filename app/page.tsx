// Next.js portfolio template
// Framework: Next.js 14 (App Router), TailwindCSS, framer-motion, lucide-react
// Usage:
// 1. Create new Next.js project: npx create-next-app my-portfolio
// 2. cd my-portfolio && npm install framer-motion lucide-react
// 3. Configure Tailwind (already set up by default in create-next-app with Tailwind template)
// 4. Replace `app/page.tsx` (or page.jsx) with this code

"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Online Parking (Example)",
    description:
      "Full-stack parking management app. Express.js backend + JSON file store for demo; responsive frontend.",
    tags: ["Express", "React", "Tailwind"],
    link: "#",
  },
  {
    id: 2,
    title: "E-ticket Transport",
    description: "Ticketing system with admin panel, JWT auth, and PostgreSQL (demo).",
    tags: ["Node.js", "Postgres", "JWT"],
    link: "#",
  },
  {
    id: 3,
    title: "Florify (E-commerce demo)",
    description: "Product catalog, categories and sales tracking. Made as a portfolio demo.",
    tags: ["Express", "Sequelize", "React"],
    link: "#",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-800">
      <header className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <div className="text-2xl font-bold">YourName</div>
        <nav className="hidden md:flex gap-6 items-center">
          <a href="#projects" className="hover:underline">
            Projects
          </a>
          <a href="#about" className="hover:underline">
            About
          </a>
          <a href="#contact" className="btn-ghost hover:underline">
            Contact
          </a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-8 items-center py-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Hello — I am <span className="text-indigo-600">Your Name</span>, a
              Full‑Stack Developer.
            </h1>
            <p className="mt-4 text-gray-600">
              I build web apps using Node.js, Express, React and modern tools.
              Currently focused on backend APIs, NestJS projects, and
              production-ready frontends.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="#projects"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-sm hover:opacity-95"
              >
                See projects
              </a>
              <a
                href="#contact"
                className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                Hire me
              </a>
            </div>

            <div className="mt-6 flex gap-3 items-center text-gray-500">
              <a href="mailto:you@example.com" aria-label="email">
                <Mail size={18} />
              </a>
              <a href="#" aria-label="github">
                <Github size={18} />
              </a>
              <a href="#" aria-label="linkedin">
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl shadow-lg p-6"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-semibold">Quick info</h3>
            <ul className="mt-4 space-y-3 text-gray-600">
              <li>
                <strong>Location:</strong> Tashkent, Uzbekistan
              </li>
              <li>
                <strong>Stack:</strong> Node.js, Express, NestJS, React, Postgres
              </li>
              <li>
                <strong>Open to:</strong> Freelance, remote work, internships
              </li>
            </ul>
          </motion.div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-12">
          <h2 className="text-3xl font-bold">Selected projects</h2>
          <p className="mt-2 text-gray-600">A few highlights from my recent work.</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-6">
            {projects.map((p) => (
              <motion.a
                key={p.id}
                href={p.link}
                className="block bg-white rounded-2xl p-5 shadow hover:shadow-md transition"
                whileHover={{ y: -4 }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{p.title}</h3>
                    <p className="mt-2 text-gray-600 text-sm">{p.description}</p>
                    <div className="mt-3 flex gap-2 flex-wrap">
                      {p.tags.map((t, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 bg-gray-100 rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-sm text-indigo-600">View</div>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-12">
          <h2 className="text-3xl font-bold">About me</h2>
          <div className="mt-4 text-gray-600 max-w-3xl">
            <p>
              I started learning web development building small Node.js APIs and
              gradually moved to full-stack applications. I enjoy writing clean
              backend code, designing database schemas, and creating simple,
              usable frontends.
            </p>

            <h4 className="mt-6 font-semibold">Experience highlights</h4>
            <ul className="mt-2 space-y-2 text-gray-600">
              <li>
                <strong>Backend:</strong> REST APIs, JWT auth, validation,
                PostgreSQL / MongoDB
              </li>
              <li>
                <strong>Frontend:</strong> React, Tailwind, responsive UI
              </li>
              <li>
                <strong>Dev tools:</strong> Docker, GitHub, CI basics, testing with
                Jest
              </li>
            </ul>
          </div>
        </section>

        {/* Skills */}
        <section className="py-12">
          <h2 className="text-3xl font-bold">Skills</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              "JavaScript",
              "TypeScript",
              "Node.js",
              "Express",
              "NestJS",
              "Postgres",
              "MongoDB",
              "React",
              "Tailwind",
              "Docker",
            ].map((s) => (
              <div
                key={s}
                className="px-3 py-2 bg-white rounded-xl shadow text-sm"
              >
                {s}
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-12">
          <h2 className="text-3xl font-bold">Contact</h2>
          <p className="mt-2 text-gray-600">Send me a message — I reply fast.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const data = new FormData(form);
                  const name = data.get("name");
                  const message = data.get("message");
                  window.location.href = `mailto:you@example.com?subject=Portfolio%20message%20from%20${encodeURIComponent(
                    String(name)
                  )}&body=${encodeURIComponent(String(message))}`;
                }}
              >
                <label className="block text-sm">Name</label>
                <input name="name" className="mt-1 block w-full rounded-md border-gray-200 p-2" />

                <label className="block text-sm mt-3">Email</label>
                <input name="email" className="mt-1 block w-full rounded-md border-gray-200 p-2" />

                <label className="block text-sm mt-3">Message</label>
                <textarea name="message" rows={5} className="mt-1 block w-full rounded-md border-gray-200 p-2" />

                <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg">Send</button>
              </form>
            </div>

            <div className="p-6">
              <h4 className="font-semibold">Other ways to reach me</h4>
              <ul className="mt-3 text-gray-600 space-y-2">
                <li>
                  <strong>Email:</strong> you@example.com
                </li>
                <li>
                  <strong>GitHub:</strong> github.com/yourname
                </li>
                <li>
                  <strong>LinkedIn:</strong> linkedin.com/in/yourname
                </li>
              </ul>

              <div className="mt-6 text-sm text-gray-500">
                Tip: Replace mailto and placeholder links with real endpoints or
                add a serverless function for form handling.
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t mt-12 py-6">
        <div className="max-w-5xl mx-auto text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Your Name — Built with Next.js & Tailwind
        </div>
      </footer>
    </div>
  );
}
