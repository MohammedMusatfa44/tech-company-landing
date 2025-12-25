"use client"

import { motion } from "framer-motion"
import { useLocale } from "@/components/locale-provider"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code, Smartphone, BarChart3 } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"

export function Services() {
  const { messages } = useLocale()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const services = [
    {
      icon: Code,
      title: messages.services.webDev.title,
      description: messages.services.webDev.description,
      color: "text-blue-500",
    },
    {
      icon: Smartphone,
      title: messages.services.mobile.title,
      description: messages.services.mobile.description,
      color: "text-green-500",
    },
    {
      icon: BarChart3,
      title: messages.services.analytics.title,
      description: messages.services.analytics.description,
      color: "text-purple-500",
    },
  ]

  return (
    <section
      id="services"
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
              {messages.services.title}
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              {messages.services.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <motion.div
                        animate={{
                          y: [0, -8, 0],
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 2.5 + index * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2,
                        }}
                      >
                        <service.icon className={`w-6 h-6 ${service.color}`} />
                      </motion.div>
                    </div>
                    <CardTitle className="text-xl sm:text-2xl">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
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

