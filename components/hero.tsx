"use client"

import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useEffect, useRef } from "react"

const translations = {
  kk: {
    title: "Марс Зерттеушісі",
    subtitle: "Жасанды интеллектпен қашықтан басқару",
    description:
      "Arduino негізіндегі білім беру платформасы. Робототехника мен ЖИ технологияларын қолданып Марс зерттеушісін басқаруды үйреніңіз.",
    cta: "Толығырақ білу",
  },
  ru: {
    title: "Марсоход",
    subtitle: "Управление с помощью искусственного интеллекта",
    description:
      "Образовательная платформа на базе Arduino. Изучите управление марсоходом с использованием робототехники и технологий ИИ.",
    cta: "Узнать больше",
  },
  en: {
    title: "Mars Rover",
    subtitle: "AI-Powered Remote Control",
    description:
      "Arduino-based educational platform. Learn to control a Mars Rover using robotics and AI technologies.",
    cta: "Learn More",
  },
}

interface Star {
  x: number
  y: number
  radius: number
  vx: number
  vy: number
  opacity: number
  fadeDirection: number
}

export function Hero() {
  const { lang } = useLanguage()
  const t = translations[lang]
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const isMobile = window.innerWidth < 768
    const STAR_COUNT = isMobile ? 40 : 100

    const stars: Star[] = []

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        opacity: Math.random(),
        fadeDirection: Math.random() > 0.5 ? 1 : -1,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      stars.forEach((star) => {
        star.x += star.vx
        star.y += star.vy

        if (star.x < 0) star.x = canvas.width
        if (star.x > canvas.width) star.x = 0
        if (star.y < 0) star.y = canvas.height
        if (star.y > canvas.height) star.y = 0

        star.opacity += star.fadeDirection * 0.01
        if (star.opacity >= 1) {
          star.opacity = 1
          star.fadeDirection = -1
        } else if (star.opacity <= 0.2) {
          star.opacity = 0.2
          star.fadeDirection = 1
        }

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`
        ctx.fill()
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-[100svh] pt-20 flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-purple-950 to-purple-900" />

      {/* Stars */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-60" />

      {/* Content */}
      <div className="relative container mx-auto px-4 text-center z-10">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          {t.title}
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-blue-300 mb-5">
          {t.subtitle}
        </p>

        <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
          {t.description}
        </p>

        <Button
          size="lg"
          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
        >
          {t.cta}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>

      {/* Scroll indicator (desktop only) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
        <div className="w-6 h-10 border-2 border-blue-400 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-blue-400 rounded-full" />
        </div>
      </div>
    </section>
  )
}
