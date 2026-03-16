"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink, Github, Folder } from "lucide-react"

const featuredProjects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce application with real-time inventory management, secure payment processing, and an admin dashboard for managing products and orders.",
    image: "/modern-ecommerce-website-dashboard-dark-theme.jpg",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Tailwind CSS"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "AI Content Generator",
    description:
      "An AI-powered content generation tool that helps marketers and writers create engaging blog posts, social media content, and marketing copy using GPT-4.",
    image: "/ai-content-generation-app-interface-dark-mode.jpg",
    tech: ["React", "Node.js", "OpenAI API", "MongoDB", "Redis"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Real-time Analytics Dashboard",
    description:
      "A comprehensive analytics dashboard that visualizes user behavior, traffic patterns, and conversion metrics in real-time with customizable reports.",
    image: "/analytics-dashboard-with-charts-dark-theme.jpg",
    tech: ["Vue.js", "D3.js", "Python", "FastAPI", "ClickHouse"],
    github: "https://github.com",
    live: "https://example.com",
  },
]

const otherProjects = [
  {
    title: "Task Management App",
    description:
      "A Kanban-style task management application with drag-and-drop functionality and team collaboration features.",
    tech: ["React", "Redux", "Node.js", "Socket.io"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Weather Dashboard",
    description: "A beautiful weather application with 7-day forecasts, interactive maps, and severe weather alerts.",
    tech: ["Next.js", "OpenWeather API", "Mapbox"],
    github: "https://github.com",
  },
  {
    title: "Markdown Editor",
    description: "A real-time markdown editor with live preview, syntax highlighting, and export options.",
    tech: ["React", "CodeMirror", "Electron"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Budget Tracker",
    description:
      "Personal finance application for tracking expenses, setting budgets, and visualizing spending habits.",
    tech: ["React Native", "Firebase", "Chart.js"],
    github: "https://github.com",
  },
  {
    title: "Recipe Finder",
    description:
      "Search and discover recipes based on ingredients you have, with nutritional information and meal planning.",
    tech: ["Vue.js", "Spoonacular API", "Vuex"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Dev Portfolio Template",
    description: "A customizable portfolio template for developers with dark mode, animations, and easy configuration.",
    tech: ["Next.js", "Framer Motion", "MDX"],
    github: "https://github.com",
    live: "https://example.com",
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [showAll, setShowAll] = useState(false)

  const displayedProjects = showAll ? otherProjects : otherProjects.slice(0, 6)

  return (
    <section id="projects" className="py-24 px-6" ref={ref}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="flex items-center gap-4 text-2xl font-bold text-foreground mb-12">
            <span className="text-primary font-mono text-lg">03.</span>
            Things I've Built
            <span className="h-px bg-muted flex-1 max-w-xs" />
          </h2>

          {/* Featured Projects */}
          <div className="space-y-24 mb-24">
            {featuredProjects.map((project, index) => (
              <FeaturedProject key={project.title} project={project} index={index} isInView={isInView} />
            ))}
          </div>

          {/* Other Projects */}
          <h3 className="text-xl font-semibold text-foreground text-center mb-8">Other Noteworthy Projects</h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayedProjects.map((project, index) => (
              <OtherProject key={project.title} project={project} index={index} isInView={isInView} />
            ))}
          </div>

          {otherProjects.length > 6 && (
            <div className="text-center mt-12">
              <button
                onClick={() => setShowAll(!showAll)}
                className="px-8 py-3 border border-primary text-primary font-mono text-sm rounded hover:bg-primary/10 transition-colors"
              >
                {showAll ? "Show Less" : "Show More"}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

function FeaturedProject({
  project,
  index,
  isInView,
}: {
  project: (typeof featuredProjects)[0]
  index: number
  isInView: boolean
}) {
  const isEven = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      className="relative grid lg:grid-cols-12 gap-4 items-center"
    >
      {/* Image */}
      <div className={`lg:col-span-7 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="block relative group overflow-hidden rounded-lg"
        >
          <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-all duration-300 z-10" />
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="w-full aspect-video object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
          />
        </a>
      </div>

      {/* Content */}
      <div className={`lg:col-span-5 ${isEven ? "lg:order-2 lg:text-right" : "lg:order-1"}`}>
        <p className="text-primary font-mono text-sm mb-2">Featured Project</p>
        <h3 className="text-2xl font-bold text-foreground mb-4">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            {project.title}
          </a>
        </h3>
        <div className="p-6 bg-card rounded-lg shadow-lg mb-4 relative z-10">
          <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
        </div>
        <ul
          className={`flex flex-wrap gap-3 text-sm font-mono text-muted-foreground mb-4 ${
            isEven ? "lg:justify-end" : ""
          }`}
        >
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className={`flex gap-4 ${isEven ? "lg:justify-end" : ""}`}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="View GitHub repository"
            >
              <Github size={20} />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="View live demo"
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

function OtherProject({
  project,
  index,
  isInView,
}: {
  project: (typeof otherProjects)[0]
  index: number
  isInView: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 * index, duration: 0.5 }}
      className="group p-6 bg-card rounded-lg border border-border hover:border-primary/50 hover:-translate-y-2 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-6">
        <Folder size={40} className="text-primary" />
        <div className="flex gap-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="View GitHub repository"
            >
              <Github size={20} />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="View live demo"
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>

      <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {project.title}
      </h4>
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>

      <ul className="flex flex-wrap gap-2 text-xs font-mono text-muted-foreground">
        {project.tech.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </motion.div>
  )
}
