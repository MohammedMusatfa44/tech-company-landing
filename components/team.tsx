"use client"

import { motion } from "framer-motion"
import { useLocale } from "@/components/locale-provider"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { AnimatedBackground } from "@/components/animated-background"
import Image from "next/image"

export function Team() {
  const { messages } = useLocale()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  const teamMembers = [
    {
      name: "John Smith",
      role: "CEO & Founder",
      avatar: "https://ui-avatars.com/api/?name=John+Smith&background=0ea5e9&color=fff&size=200",
    },
    {
      name: "Emily Chen",
      role: "CTO",
      avatar: "https://ui-avatars.com/api/?name=Emily+Chen&background=8b5cf6&color=fff&size=200",
    },
    {
      name: "Michael Rodriguez",
      role: "Lead Developer",
      avatar: "https://ui-avatars.com/api/?name=Michael+Rodriguez&background=10b981&color=fff&size=200",
    },
    {
      name: "Sara Al-Mansouri",
      role: "Design Director",
      avatar: "https://ui-avatars.com/api/?name=Sara+Al-Mansouri&background=f59e0b&color=fff&size=200",
    },
  ]

  return (
    <section
      id="team"
      ref={ref}
      className="relative py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden"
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
              {messages.team.title}
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              {messages.team.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="flex justify-center"
              >
                <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow w-full">
                  <CardContent className="p-6">
                    <motion.div
                      className="relative mb-4 mx-auto w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36"
                      animate={{
                        y: [0, -8, 0],
                        scale: [1, 1.02, 1],
                      }}
                      transition={{
                        duration: 3 + index * 0.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.2,
                      }}
                    >
                      <Image
                        src={member.avatar}
                        alt={member.name}
                        width={144}
                        height={144}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </motion.div>
                    <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

