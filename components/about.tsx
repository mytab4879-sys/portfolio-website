"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="flex items-center gap-4 text-2xl font-bold text-foreground mb-8">
            <span className="text-primary font-mono text-lg">01.</span>
            About Me
            <span className="h-px bg-muted flex-1 max-w-xs" />
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Hello! I'm Alex, a passionate software engineer based in San Francisco. I enjoy creating things that
                live on the internet, whether that be websites, applications, or anything in between. My goal is to
                always build products that provide pixel-perfect, performant experiences.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Shortly after graduating from <span className="text-primary">UC Berkeley</span>, I joined the
                engineering team at a <span className="text-primary">tech startup</span> where I work on a wide variety
                of interesting and meaningful projects on a daily basis.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Here are a few technologies I've been working with recently:
              </p>

              <ul className="grid grid-cols-2 gap-2 text-sm font-mono">
                {["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "AWS"].map((tech) => (
                  <li key={tech} className="flex items-center gap-2 text-muted-foreground">
                    <span className="text-primary">▹</span>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="relative group"
            >
              <div className="relative z-10 rounded overflow-hidden">
                <img
                  src="/software-developer-working-at-desk-professional.jpg"
                  alt="About Alex"
                  className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-all duration-300" />
              </div>
              <div className="absolute inset-0 border-2 border-primary rounded translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
