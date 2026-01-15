"use client"

import { useLanguage } from "@/lib/language-context"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Brain, Satellite, GraduationCap } from "lucide-react"

const translations = {
  kk: {
    title: "Платформа мүмкіндіктері",
    description:
      "Заманауи технологияларды пайдаланып робототехникалық жүйелерді басқаруды үйреніңіз",
    feature1: "ЖИ-қуатталған басқару",
    feature1desc:
      "TensorFlow.js арқылы роботты басқару жүйесі. Нейрон желілерімен машиналық оқытуды тікелей браузерде қолданыңыз.",
    feature2: "3D Робот Симуляторы",
    feature2desc:
      "Mars Rover 3D моделін интерактивті басқаруымен зерттеңіз. Интерактивті басқару мен AR режимі қолжетімді.",
    feature3: "Білім беру платформасы",
    feature3desc:
      "Робототехника оқу бағдарламасы бойынша материалдар. Python, Arduino және Three.js үйрену модульдері.",
    stat1: "ЖИ модельдері",
    stat2: "Сенсорлар",
    stat3: "Нақты уақыт",
  },
  ru: {
    title: "Возможности платформы",
    description:
      "Изучите управление робототехническими системами с использованием современных технологий",
    feature1: "Управление с помощью ИИ",
    feature1desc:
      "Система управления роботом через TensorFlow.js. Используйте нейронные сети и машинное обучение прямо в браузере.",
    feature2: "3D Симулятор робота",
    feature2desc:
      "Исследуйте 3D модель Mars Rover с интерактивным управлением. Доступны интерактивное управление и AR режим.",
    feature3: "Образовательная платформа",
    feature3desc:
      "Материалы по робототехнике. Модули обучения Python, Arduino и Three.js.",
    stat1: "ИИ моделей",
    stat2: "Датчиков",
    stat3: "Реальное время",
  },
  en: {
    title: "Platform Features",
    description:
      "Learn to control robotic systems using modern technologies",
    feature1: "AI-Powered Control",
    feature1desc:
      "Robot control system via TensorFlow.js. Use neural networks and machine learning directly in the browser.",
    feature2: "3D Robot Simulator",
    feature2desc:
      "Explore the Mars Rover 3D model with interactive controls. Interactive control and AR mode available.",
    feature3: "Educational Platform",
    feature3desc:
      "Robotics curriculum materials. Python, Arduino, and Three.js learning modules.",
    stat1: "AI Models",
    stat2: "Sensors",
    stat3: "Real-time",
  },
}

export function Features() {
  const { lang } = useLanguage()
  const t = translations[lang]

  return (
    <section
      id="features"
      className="py-16 sm:py-20 px-4 scroll-mt-24"
    >
      <div className="container mx-auto">
        {/* Title */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            {t.description}
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 mb-12">
          <Card className="border-blue-500/20 bg-card/50 backdrop-blur">
            <CardHeader className="items-center text-center sm:items-start sm:text-left">
              <Brain className="w-10 h-10 sm:w-12 sm:h-12 text-blue-400 mb-3" />
              <CardTitle className="text-lg sm:text-xl">
                {t.feature1}
              </CardTitle>
              <CardDescription className="text-sm sm:text-base">
                {t.feature1desc}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-purple-500/20 bg-card/50 backdrop-blur">
            <CardHeader className="items-center text-center sm:items-start sm:text-left">
              <Satellite className="w-10 h-10 sm:w-12 sm:h-12 text-purple-400 mb-3" />
              <CardTitle className="text-lg sm:text-xl">
                {t.feature2}
              </CardTitle>
              <CardDescription className="text-sm sm:text-base">
                {t.feature2desc}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-pink-500/20 bg-card/50 backdrop-blur">
            <CardHeader className="items-center text-center sm:items-start sm:text-left">
              <GraduationCap className="w-10 h-10 sm:w-12 sm:h-12 text-pink-400 mb-3" />
              <CardTitle className="text-lg sm:text-xl">
                {t.feature3}
              </CardTitle>
              <CardDescription className="text-sm sm:text-base">
                {t.feature3desc}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1">
                5+
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                {t.stat1}
              </div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-2xl sm:text-3xl font-bold text-purple-400 mb-1">
                8
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                {t.stat2}
              </div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-2xl sm:text-3xl font-bold text-pink-400 mb-1">
                24/7
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                {t.stat3}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
