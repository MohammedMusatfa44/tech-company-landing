"use client"

import * as React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { Locale, defaultLocale } from "@/lib/i18n"

type LocaleContextType = {
  locale: Locale
  setLocale: (locale: Locale) => void
  messages: ReturnType<typeof import("@/lib/i18n").getMessages>
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined)

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale)

  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale | null
    if (saved && (saved === "en" || saved === "ar")) {
      setLocaleState(saved)
    }
  }, [])

  const setLocale = (newLocale: Locale) => {
    if (newLocale === locale) return
    
    // Add subtle fade transition for smooth language switch
    const body = document.body
    body.style.transition = "opacity 0.15s ease"
    body.style.opacity = "0.85"
    
    setTimeout(() => {
      setLocaleState(newLocale)
      localStorage.setItem("locale", newLocale)
      document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr"
      document.documentElement.lang = newLocale
      
      // Fade back in smoothly
      requestAnimationFrame(() => {
        body.style.opacity = "1"
      })
    }, 80)
  }

  useEffect(() => {
    // Set initial direction without transition on mount
    if (typeof window !== "undefined") {
      document.documentElement.dir = locale === "ar" ? "rtl" : "ltr"
      document.documentElement.lang = locale
    }
  }, [locale])

  const messages = require("@/lib/i18n").getMessages(locale)

  return (
    <LocaleContext.Provider value={{ locale, setLocale, messages }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (context === undefined) {
    throw new Error("useLocale must be used within a LocaleProvider")
  }
  return context
}

