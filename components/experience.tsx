"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const experiences = [
  {
    title: "Senior Software Engineer",
    company: "TechCorp Inc.",
    companyUrl: "https://example.com",
    date: "2022 — Present",
    description: [
      "Lead development of customer-facing features using React, Next.js, and TypeScript, improving user engagement by 40%",
      "Architect and implement scalable backend services using Node.js and PostgreSQL, handling 10M+ daily requests",
      "Mentor junior developers and conduct code reviews to maintain high code quality standards",
      "Collaborate with product and design teams to define technical requirements and deliver features on schedule",
    ],
  },
  {
    title: "Software Engineer",
    company: "StartupXYZ",
    companyUrl: "https://example.com",
    date: "2020 — 2022",
    description: [
      "Built and maintained multiple client projects using React, Vue.js, and various backend technologies",
      "Implemented CI/CD pipelines using GitHub Actions and Docker, reducing deployment time by 60%",
      "Developed RESTful APIs and GraphQL services for mobile and web applications",
      "Participated in agile development processes and contributed to sprint planning and retrospectives",
    ],
  },
  {
    title: "Junior Developer",
    company: "Digital Agency Co.",
    companyUrl: "https://example.com",
    date: "2018 — 2020",
    description: [
      "Developed responsive web applications using HTML, CSS, JavaScript, and React",
      "Collaborated with designers to implement pixel-perfect UI components",
      "Optimized website performance and improved Core Web Vitals scores",
      "Maintained and updated legacy codebases while learning modern development practices",
    ],
  },
  {
    title: "B.S. Computer Science",
    company: "UC Berkeley",
    companyUrl: "https://berkeley.edu",
    date: "2014 — 2018",
    description: [
      "Graduated with honors (GPA: 3.8/4.0)",
      "Relevant coursework: Data Structures, Algorithms, Web Development, Database Systems",
      "Senior project: Built a machine learning-powered recommendation system for local businesses",
      "Active member of the Computer Science Student Association and Hackathon club",
    ],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24 px-6 bg-card/50" ref={ref}>
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="flex items-center gap-4 text-2xl font-bold text-foreground mb-12">
            <span className="text-primary font-mono text-lg">04.</span>
            Where I've Worked
            <span className="h-px bg-muted flex-1 max-w-xs" />
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={`${exp.company}-${exp.title}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 md:-translate-x-1/2 z-10 ring-4 ring-background" />

                  {/* Date */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"}`}>
                    <p className="text-primary font-mono text-sm pl-6 md:pl-0">{exp.date}</p>
                  </div>

                  {/* Content */}
                  <div className={`md:w-1/2 pl-6 md:pl-0 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                    <h3 className="text-lg font-semibold text-foreground">{exp.title}</h3>
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {exp.company}
                    </a>
                    <ul className="mt-4 space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                          <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
