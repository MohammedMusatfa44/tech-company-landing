"use client"

import { motion } from "framer-motion"
import { useLocale } from "@/components/locale-provider"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"
import Image from "next/image"

export function Reviews() {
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  const testimonials = messages.reviews.testimonials.map((testimonial, index) => ({
    ...testimonial,
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.author)}&background=${
      index === 0 ? '0ea5e9' : index === 1 ? '8b5cf6' : '10b981'
    }&color=fff`,
  }))

  return (
    <section
      id="reviews"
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
              {messages.reviews.title}
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              {messages.reviews.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full p-6 hover:shadow-xl transition-shadow">
                  <CardContent className="p-0">
                    <motion.div
                      animate={{
                        y: [0, -6, 0],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 2.5 + index * 0.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.2,
                      }}
                    >
                      <Quote className="w-8 h-8 text-primary mb-4" />
                    </motion.div>
                    <p className="text-muted-foreground mb-6 text-base sm:text-lg">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-4">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.author}
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold">{testimonial.author}</p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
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

