"use client"

import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface AnimatedIconProps {
  icon: LucideIcon
  className?: string
  size?: number
  animationType?: "float" | "rotate" | "pulse" | "bounce"
}

export function AnimatedIcon({
  icon: Icon,
  className,
  size = 24,
  animationType = "float",
}: AnimatedIconProps) {
  const animations = {
    float: {
      y: [0, -10, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
    rotate: {
      rotate: [0, 360],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "linear",
      },
    },
    pulse: {
      scale: [1, 1.1, 1],
      opacity: [1, 0.8, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
    bounce: {
      y: [0, -8, 0],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  }

  return (
    <motion.div
      animate={animations[animationType]}
      className={cn("inline-flex", className)}
    >
      <Icon size={size} />
    </motion.div>
  )
}

