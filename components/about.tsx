"use client"

import { motion } from "framer-motion"
import { useLocale } from "@/components/locale-provider"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Users, Target, Award } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"

export function About() {
  const { messages } = useLocale()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const features = [
    {
      icon: Users,
      title: messages.about.features.expertTeam.title,
      description: messages.about.features.expertTeam.description,
    },
    {
      icon: Target,
      title: messages.about.features.focusedSolutions.title,
      description: messages.about.features.focusedSolutions.description,
    },
    {
      icon: Award,
      title: messages.about.features.provenTrack.title,
      description: messages.about.features.provenTrack.description,
    },
  ]

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-muted/30 overflow-hidden"
    >
      <AnimatedBackground />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              {messages.about.title}
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              {messages.about.subtitle}
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-12 md:mb-16"
          >
            <div className="space-y-4 text-base sm:text-lg text-muted-foreground">
              <p>{messages.about.description}</p>
            </div>
            <div className="relative h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Users className="w-32 h-32 text-primary/30" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-shadow"
              >
                <motion.div
                  animate={{
                    y: [0, -6, 0],
                    rotate: [0, 3, -3, 0],
                  }}
                  transition={{
                    duration: 2 + index * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2,
                  }}
                >
                  <feature.icon className="w-10 h-10 text-primary mb-4" />
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

