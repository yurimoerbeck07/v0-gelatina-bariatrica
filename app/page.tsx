"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import {
  ArrowLeft,
  Check,
  Flame,
  Heart,
  Dumbbell,
  Sparkles,
  Camera,
  Frown,
  Feather,
  Clock,
  DollarSign,
  Gift,
} from "lucide-react"
import Image from "next/image"

// Tipos para os dados do formulário
type FormData = {
  name: string
  currentWeight: number
  height: number
  goalWeight: number
  weightLossGoal: string
  weightImpact: string
  appearanceHappiness: string
  barriers: string
  goal: string
  activity: string
  diet: string
  water: string
}

export default function QuizFunnel() {
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState<FormData>({
    name: "",
    currentWeight: 70,
    height: 170,
    goalWeight: 60,
    weightLossGoal: "",
    weightImpact: "",
    appearanceHappiness: "",
    barriers: "",
    goal: "",
    activity: "",
    diet: "",
    water: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)
  const [wheelRotation, setWheelRotation] = useState(0)
  const [prizeWon, setPrizeWon] = useState("")
  const [showConfetti, setShowConfetti] = useState(false)
  const [showWinMessage, setShowWinMessage] = useState(false)
  const [revealedBonuses, setRevealedBonuses] = useState<number[]>([])

  const totalSteps = 18

  const progress = (step / totalSteps) * 100

  const handleNext = () => {
    if (step === 14) {
      // Página de carregamento
      setIsLoading(true)
      let currentProgress = 0
      const interval = setInterval(() => {
        currentProgress += 2
        setLoadingProgress(currentProgress)
        if (currentProgress >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsLoading(false)
            setStep(step + 1)
          }, 500)
        }
      }, 60)
    } else {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    if (step > 0 && !isLoading) {
      setStep(step - 1)
    }
  }

  // Função da roleta
  const spinWheel = () => {
    if (isSpinning) return
    setIsSpinning(true)

    const spins = 5 + Math.random() * 3
    const randomDegree = Math.floor(Math.random() * 360)
    const totalRotation = spins * 360 + randomDegree

    setWheelRotation(totalRotation)

    setTimeout(() => {
      setIsSpinning(false)
      const normalizedAngle = randomDegree % 360
      const prizeIndex = Math.floor(((360 - normalizedAngle + 30) % 360) / 60)

      const prizes = ["15% OFF", "20% OFF", "10% OFF", "25% OFF", "5% OFF", "30% OFF"]
      setPrizeWon(prizes[prizeIndex])

      setTimeout(() => {
        setShowWinMessage(true)
        setShowConfetti(true)
      }, 500)
    }, 4000)
  }

  const revealBonus = (index: number) => {
    if (!revealedBonuses.includes(index)) {
      setRevealedBonuses([...revealedBonuses, index])
    }
  }

  const calculateIMC = () => {
    const heightInMeters = formData.height / 100
    return (formData.currentWeight / (heightInMeters * heightInMeters)).toFixed(1)
  }

  const calculateWeightLoss = () => {
    return (formData.currentWeight - formData.goalWeight).toFixed(1)
  }

  // Página inicial (Step 0)
  if (step === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                Descubra o Segredo Para{" "}
                <span className="text-green-600 relative">
                  Emagrecer Rápido
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 300 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 10C50 2 100 2 150 6C200 10 250 4 298 8"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="text-green-600"
                    />
                  </svg>
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
                Sem dietas malucas, sem treinos pesados. Apenas um método comprovado que funciona!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center gap-2 text-gray-700">
                <Check className="h-5 w-5 text-green-600" />
                <span className="font-medium">Resultados em 21 dias</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Check className="h-5 w-5 text-green-600" />
                <span className="font-medium">100% Natural</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Check className="h-5 w-5 text-green-600" />
                <span className="font-medium">Sem efeito rebote</span>
              </div>
            </div>

            <Card className="p-8 shadow-2xl border-2 border-green-100 bg-white">
              <div className="space-y-6">
                <div className="flex items-center justify-center gap-3">
                  <Sparkles className="h-8 w-8 text-yellow-500" />
                  <h2 className="text-2xl font-bold text-gray-900">Faça o Quiz Gratuito</h2>
                  <Sparkles className="h-8 w-8 text-yellow-500" />
                </div>
                <p className="text-gray-600">
                  Responda algumas perguntas rápidas e descubra seu plano personalizado de emagrecimento
                </p>
                <Button
                  onClick={handleNext}
                  size="lg"
                  className="w-full bg-green-600 hover:bg-green-700 text-white text-xl py-8 rounded-full shadow-lg font-bold transform hover:scale-105 transition-all"
                >
                  Começar Agora - É Grátis! 🚀
                </Button>
                <p className="text-sm text-gray-500">⏱️ Leva apenas 2 minutos</p>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">+10.000</div>
                <div className="text-gray-600">Pessoas transformadas</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">4.9⭐</div>
                <div className="text-gray-600">Avaliação média</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">-12kg</div>
                <div className="text-gray-600">Perda média em 21 dias</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Página 1: Boas-vindas (Now Step 1)
  if (step === 1) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center pt-6">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={180}
                height={180}
                className="mx-auto w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 object-contain"
                priority
              />
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Primeiro, como podemos te chamar?</h2>
              <p className="text-gray-600">Queremos personalizar sua experiência</p>
            </div>

            <Card className="p-8 shadow-lg">
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">Seu nome</label>
                <Input
                  type="text"
                  placeholder="Digite seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="text-lg p-6 border-2 border-gray-200 focus:border-green-600 rounded-xl"
                />
              </div>
            </Card>

            <Button
              onClick={handleNext}
              disabled={!formData.name}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-7 text-lg rounded-full shadow-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation active:scale-[0.98]"
            >
              Continuar ✓
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Página 2: Peso atual (Now Step 2)
  if (step === 2) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center pt-6">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={180}
                height={180}
                className="mx-auto w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 object-contain"
              />
            </div>

            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Qual é o seu <span className="text-green-600">peso atual</span>?
              </h2>
              <p className="text-base text-gray-600">
                Estamos quase lá! Vamos ajustar seu plano de acordo com seu corpo.
              </p>
            </div>

            <Card className="p-8 space-y-8 shadow-lg border-2 rounded-3xl">
              <div className="flex items-center justify-center gap-4 bg-gray-50 rounded-2xl p-4">
                <button className="px-6 py-3 bg-white rounded-lg font-medium text-green-600 border-2 border-green-600 text-base touch-manipulation">
                  kg
                </button>
                <button className="px-6 py-3 text-gray-400 text-base touch-manipulation">lb</button>
              </div>

              <div className="text-center space-y-6">
                <div className="text-6xl font-bold text-gray-900">
                  {formData.currentWeight} <span className="text-3xl text-gray-500">kg</span>
                </div>

                <div className="py-4">
                  <Slider
                    value={[formData.currentWeight]}
                    onValueChange={(value) => setFormData({ ...formData, currentWeight: value[0] })}
                    min={40}
                    max={150}
                    step={1}
                    className="w-full touch-none cursor-pointer"
                  />
                </div>

                <div className="flex justify-between text-sm text-gray-400 px-1">
                  <span>40</span>
                  <span>95</span>
                  <span>150</span>
                </div>

                <div className="text-sm text-gray-500 bg-green-50 p-4 rounded-lg">
                  <p className="font-medium">Arraste para ajustar</p>
                  <p>Baseado nisso, ajustaremos a dosagem ideal para os melhores resultados!</p>
                </div>
              </div>

              <Button
                onClick={handleNext}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-7 text-lg rounded-full font-semibold touch-manipulation active:scale-[0.98]"
              >
                Continuar
              </Button>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // Página 3: Altura (Now Step 3)
  if (step === 3) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center pt-6">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={180}
                height={180}
                className="mx-auto w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 object-contain"
              />
            </div>

            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Qual é a sua <span className="text-green-600">altura</span>?
              </h2>
              <p className="text-base text-gray-600">
                Isso nos ajudará a calcular a quantidade exata da Gelatina Bariátrica para seu corpo.
              </p>
            </div>

            <Card className="p-8 space-y-8 shadow-lg border-2 rounded-3xl">
              <div className="flex items-center justify-center gap-4 bg-gray-50 rounded-2xl p-4">
                <button className="px-6 py-3 bg-white rounded-lg font-medium text-green-600 border-2 border-green-600 text-base touch-manipulation">
                  cm
                </button>
                <button className="px-6 py-3 text-gray-400 text-base touch-manipulation">pol</button>
              </div>

              <div className="text-center space-y-6">
                <div className="text-6xl font-bold text-gray-900">
                  {formData.height} <span className="text-3xl text-gray-500">cm</span>
                </div>

                <div className="py-4">
                  <Slider
                    value={[formData.height]}
                    onValueChange={(value) => setFormData({ ...formData, height: value[0] })}
                    min={140}
                    max={210}
                    step={1}
                    className="w-full touch-none cursor-pointer"
                  />
                </div>

                <div className="flex justify-between text-sm text-gray-400 px-1">
                  <span>140</span>
                  <span>175</span>
                  <span>210</span>
                </div>

                <div className="text-sm text-gray-500 bg-green-50 p-4 rounded-lg">
                  <p className="font-medium">Arraste para ajustar</p>
                  <p>Isso nos ajudará a calcular a quantidade exata da Gelatina Bariátrica para seu corpo.</p>
                </div>
              </div>

              <Button
                onClick={handleNext}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-7 text-lg rounded-full font-semibold touch-manipulation active:scale-[0.98]"
              >
                Continuar
              </Button>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // Página 4: Impacto do peso (Now Step 4)
  if (step === 4) {
    const impactOptions = [
      {
        value: "fotos",
        label: "Evito tirar fotos porque tenho vergonha",
        icon: Camera,
        bgColor: "bg-green-50",
        iconColor: "text-green-600",
      },
      {
        value: "parceiro",
        label: "Meu parceiro não me olha mais com desejo como antes",
        icon: Heart,
        bgColor: "bg-pink-50",
        iconColor: "text-pink-600",
      },
      {
        value: "social",
        label: "Evito encontros sociais porque não me sinto bem comigo mesma",
        icon: Frown,
        bgColor: "bg-orange-50",
        iconColor: "text-orange-600",
      },
      {
        value: "nenhuma",
        label: "Nenhuma das opções",
        icon: Feather,
        bgColor: "bg-blue-50",
        iconColor: "text-blue-600",
      },
    ]

    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center pt-6">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={180}
                height={180}
                className="mx-auto w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 object-contain"
              />
            </div>

            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Como o seu peso <span className="text-green-600">impacta sua vida</span>?
              </h2>
            </div>

            <div className="space-y-3">
              {impactOptions.map((option) => {
                const Icon = option.icon
                return (
                  <button
                    key={option.value}
                    onClick={() => {
                      setFormData({ ...formData, weightImpact: option.value })
                      setTimeout(handleNext, 300)
                    }}
                    className={`w-full p-5 sm:p-6 rounded-2xl border-2 text-left transition-all hover:border-green-600 active:scale-[0.98] ${
                      formData.weightImpact === option.value
                        ? `border-green-600 ${option.bgColor}`
                        : "border-gray-200 bg-white hover:bg-green-50"
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div
                        className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 ${option.bgColor} rounded-xl flex items-center justify-center`}
                      >
                        <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${option.iconColor}`} />
                      </div>
                      <span className="text-sm sm:text-base font-medium text-gray-900 leading-snug">
                        {option.label}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Página 5: Felicidade com a aparência (Now Step 5)
  if (step === 5) {
    const happinessOptions = [
      {
        value: "acima-peso",
        label: "Não, porque me sinto acima do peso",
        icon: "😔",
        bgColor: "bg-yellow-50",
      },
      {
        value: "roupas",
        label: "Não, porque não consigo usar as roupas que gosto",
        icon: "😞",
        bgColor: "bg-orange-50",
      },
      {
        value: "energia",
        label: "Não, porque me sinto sem energia e disposição",
        icon: "😢",
        bgColor: "bg-red-50",
      },
      {
        value: "feliz",
        label: "Sim, estou feliz com minha aparência",
        icon: "😊",
        bgColor: "bg-green-50",
      },
    ]

    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={120}
                height={120}
                className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              />
            </div>

            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Você está realmente <span className="text-green-600">feliz</span> com{" "}
                <span className="text-red-600">sua aparência</span>?
              </h2>
            </div>

            <div className="space-y-3">
              {happinessOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setFormData({ ...formData, appearanceHappiness: option.value })
                    setTimeout(handleNext, 300)
                  }}
                  className={`w-full p-5 sm:p-6 rounded-2xl border-2 text-left transition-all hover:border-green-600 active:scale-[0.98] ${
                    formData.appearanceHappiness === option.value
                      ? `border-green-600 ${option.bgColor}`
                      : "border-gray-200 bg-white hover:bg-green-50"
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="text-2xl sm:text-3xl">{option.icon}</span>
                    <span className="text-sm sm:text-base font-medium text-gray-900 leading-snug">{option.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Página 6: Barreiras (Now Step 6)
  if (step === 6) {
    const barriersOptions = [
      {
        value: "tempo",
        label: "Falta de tempo",
        subtitle: "Rotina agitada.",
        icon: Clock,
        bgColor: "bg-gray-50",
        iconColor: "text-gray-600",
      },
      {
        value: "autocontrole",
        label: "Autocontrole",
        subtitle: "Dificuldade em resistir a tentações alimentares.",
        icon: Clock,
        bgColor: "bg-orange-50",
        iconColor: "text-orange-600",
      },
      {
        value: "financeiro",
        label: "Financeiro",
        subtitle: "Achar opções saudáveis mais caras do que alimentos processados.",
        icon: DollarSign,
        bgColor: "bg-green-50",
        iconColor: "text-green-600",
      },
    ]

    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={120}
                height={120}
                className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              />
            </div>

            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                O que mais te <span className="text-red-600">impede</span> de{" "}
                <span className="text-red-600">emagrecer</span>?
              </h2>
            </div>

            <div className="space-y-3">
              {barriersOptions.map((option) => {
                const Icon = option.icon
                return (
                  <button
                    key={option.value}
                    onClick={() => {
                      setFormData({ ...formData, barriers: option.value })
                      setTimeout(handleNext, 300)
                    }}
                    className={`w-full p-5 sm:p-6 rounded-2xl border-2 text-left transition-all hover:border-green-600 active:scale-[0.98] ${
                      formData.barriers === option.value
                        ? `border-green-600 ${option.bgColor}`
                        : "border-gray-200 bg-white hover:bg-green-50"
                    }`}
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div
                        className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 ${option.bgColor} rounded-xl flex items-center justify-center mt-1 sm:mt-1.5`}
                      >
                        <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${option.iconColor}`} />
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-bold text-gray-900 leading-snug">{option.label}</p>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1">{option.subtitle}</p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Página 7: Objetivo de peso (Now Step 7)
  if (step === 7) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={120}
                height={120}
                className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              />
            </div>

            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Qual é o seu <span className="text-green-600">objetivo de peso</span> (desejado)?
              </h2>
              <p className="text-base text-gray-600">
                Isso nos ajudará a personalizar um plano especificamente para você.
              </p>
            </div>

            <Card className="p-8 space-y-8 shadow-lg border-2 rounded-3xl">
              <div className="flex items-center justify-center gap-4 bg-gray-50 rounded-2xl p-4">
                <button className="px-6 py-3 bg-white rounded-lg font-medium text-green-600 border-2 border-green-600 text-base touch-manipulation">
                  kg
                </button>
                <button className="px-6 py-3 text-gray-400 text-base touch-manipulation">lb</button>
              </div>

              <div className="text-center space-y-6">
                <div className="text-6xl font-bold text-gray-900">
                  {formData.goalWeight} <span className="text-3xl text-gray-500">kg</span>
                </div>

                <div className="py-4">
                  <Slider
                    value={[formData.goalWeight]}
                    onValueChange={(value) => setFormData({ ...formData, goalWeight: value[0] })}
                    min={40}
                    max={120}
                    step={1}
                    className="w-full touch-none cursor-pointer"
                  />
                </div>

                <div className="flex justify-between text-sm text-gray-400 px-1">
                  <span>40</span>
                  <span>80</span>
                  <span>120</span>
                </div>

                <div className="text-sm text-gray-500 bg-green-50 p-4 rounded-lg">
                  <p className="font-medium">Arraste para ajustar</p>
                  <p>Baseado nisso, ajustaremos a dosagem ideal para os melhores resultados!</p>
                </div>
              </div>

              <Button
                onClick={handleNext}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-7 text-lg rounded-full font-semibold touch-manipulation active:scale-[0.98]"
              >
                Continuar
              </Button>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // Página 8: Meta de perda de peso (Now Step 8)
  if (step === 8) {
    const options = [
      { value: "ate-5", label: "Até 5 kg", icon: "🎯" },
      { value: "6-10", label: "De 6 a 10 kg", icon: "💪" },
      { value: "11-15", label: "De 11 a 15 kg", icon: "🔥" },
      { value: "16-20", label: "De 16 a 20 kg", icon: "⚡" },
      { value: "mais-20", label: "Mais de 20 kg", icon: "🚀" },
    ]

    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={120}
                height={120}
                className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              />
            </div>

            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Quantos quilos você <span className="text-green-600">deseja perder</span>?
              </h2>
              <p className="text-base text-gray-600">
                O protocolo Gelatina Bariátrica ajuda a eliminar gordura de forma acelerada.
              </p>
            </div>

            <div className="space-y-3">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setFormData({ ...formData, weightLossGoal: option.value })
                    setTimeout(handleNext, 300)
                  }}
                  className={`w-full p-5 sm:p-6 rounded-2xl border-2 text-left transition-all hover:border-green-600 active:scale-[0.98] ${
                    formData.weightLossGoal === option.value
                      ? "border-green-600 bg-green-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className="text-2xl sm:text-3xl">{option.icon}</span>
                      <span className="text-sm sm:text-base font-medium text-gray-900">{option.label}</span>
                    </div>
                    <ArrowLeft className="h-5 w-5 text-gray-400 rotate-180" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Step 9 (was 8)
  if (step === 9) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full space-y-8">
            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
                Como a <span className="text-green-600">"Gelatina Bariátrica"</span> funciona?
              </h2>
            </div>

            <Card className="p-8 shadow-lg space-y-8">
              <div className="relative">
                {/* TODO: SUBSTITUIR IMAGEM EXPLICATIVA */}
                {/* <Image
                  src="/images/efeitoGelatina.jpg"
                  alt="Como funciona"
                  width={800}
                  height={600}
                  priority
                  unoptimized={true}
                  loading="eager"
                  placeholder="empty"
                  className="w-full h-auto rounded-lg"
                /> */}
              </div>

              <div className="bg-green-50 p-6 rounded-xl space-y-2">
                <p className="text-gray-700 leading-relaxed">
                  <span className="font-bold text-green-700">A Gelatina Bariátrica</span> age enquanto você dorme,{" "}
                  <span className="font-bold text-green-700">queimando gordura de forma acelerada!</span>
                </p>
              </div>
            </Card>

            <Button
              onClick={handleNext}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-7 text-lg rounded-full shadow-lg font-semibold touch-manipulation active:scale-[0.98]"
            >
              Continuar ✓
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Step 10 (was 9)
  if (step === 10) {
    const goals = [
      { value: "emagrecer", label: "Emagrecer e definir", icon: Flame, color: "text-red-500" },
      { value: "massa", label: "Ganhar massa magra", icon: Dumbbell, color: "text-blue-500" },
      { value: "saude", label: "Melhorar energia e saúde", icon: Heart, color: "text-green-500" },
    ]

    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={120}
                height={120}
                className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              />
            </div>

            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Qual é o seu <span className="text-green-600">principal objetivo</span> nas próximas semanas?
              </h2>
            </div>

            <div className="space-y-4">
              {goals.map((goal) => {
                const Icon = goal.icon
                return (
                  <button
                    key={goal.value}
                    onClick={() => {
                      setFormData({ ...formData, goal: goal.value })
                      setTimeout(handleNext, 300)
                    }}
                    className={`w-full p-5 sm:p-6 rounded-2xl border-2 text-left transition-all hover:border-green-600 active:scale-[0.98] ${
                      formData.goal === goal.value ? "border-green-600 bg-green-50" : "border-gray-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div
                        className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gray-50 rounded-xl flex items-center justify-center ${goal.color}`}
                      >
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                      <span className="text-sm sm:text-base font-medium text-gray-900">{goal.label}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Step 11 (was 10)
  if (step === 11) {
    const activities = [
      { value: "nenhuma", label: "Nenhuma", icon: "💤" },
      { value: "1-2", label: "1 a 2 vezes", icon: "🚶‍♀️" },
      { value: "3-5", label: "3 a 5 vezes", icon: "🏋️" },
      { value: "todos", label: "Todos os dias", icon: "🔥" },
    ]

    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={120}
                height={120}
                className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              />
            </div>

            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Quantas vezes por semana você pratica <span className="text-green-600">atividade física</span>?
              </h2>
            </div>

            <div className="space-y-3">
              {activities.map((activity) => (
                <button
                  key={activity.value}
                  onClick={() => {
                    setFormData({ ...formData, activity: activity.value })
                    setTimeout(handleNext, 300)
                  }}
                  className={`w-full p-5 sm:p-6 rounded-2xl border-2 text-left transition-all hover:border-green-600 active:scale-[0.98] ${
                    formData.activity === activity.value ? "border-green-600 bg-green-50" : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="text-2xl sm:text-3xl">{activity.icon}</span>
                    <span className="text-sm sm:text-base font-medium text-gray-900">{activity.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Step 12 (was 11)
  if (step === 12) {
    const diets = [
      { value: "desregrada", label: "Desregrada, como o que dá", icon: "🍕" },
      { value: "tento", label: "Tento me alimentar bem, mas acabo desistindo", icon: "🥗" },
      { value: "sigo", label: "Sigo regras, mas não vejo resultados", icon: "🍚" },
    ]

    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={120}
                height={120}
                className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              />
            </div>

            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Como é sua <span className="text-green-600">alimentação</span> no dia a dia?
              </h2>
            </div>

            <div className="space-y-3">
              {diets.map((diet) => (
                <button
                  key={diet.value}
                  onClick={() => {
                    setFormData({ ...formData, diet: diet.value })
                    setTimeout(handleNext, 300)
                  }}
                  className={`w-full p-5 sm:p-6 rounded-2xl border-2 text-left transition-all hover:border-green-600 active:scale-[0.98] ${
                    formData.diet === diet.value ? "border-green-600 bg-green-50" : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="text-2xl sm:text-3xl">{diet.icon}</span>
                    <span className="text-sm sm:text-base font-medium text-gray-900">{diet.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Step 13 (was 12)
  if (step === 13) {
    const waterOptions = [
      { value: "menos-3", label: "Menos de 3", icon: "🥤" },
      { value: "4-6", label: "Entre 4 e 6", icon: "💧" },
      { value: "mais-7", label: "Mais de 7", icon: "💦" },
    ]

    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="w-full bg-gray-100 h-3">
          <div className="bg-green-600 h-3 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-lg w-full space-y-8">
            <div className="text-center">
              <Image
                src="/logo.png"
                alt="Gelatina Bariátrica Logo"
                width={120}
                height={120}
                className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              />
            </div>

            <button
              onClick={handleBack}
              className="text-gray-400 hover:text-gray-600 transition-colors p-3 -ml-2 touch-manipulation"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Quantos copos de <span className="text-green-600">água</span> você bebe por dia?
              </h2>
            </div>

            <div className="space-y-3">
              {waterOptions.map((water) => (
                <button
                  key={water.value}
                  onClick={() => {
                    setFormData({ ...formData, water: water.value })
                    setTimeout(handleNext, 300)
                  }}
                  className={`w-full p-5 sm:p-6 rounded-2xl border-2 text-left transition-all hover:border-green-600 active:scale-[0.98] ${
                    formData.water === water.value ? "border-green-600 bg-green-50" : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="text-2xl sm:text-3xl">{water.icon}</span>
                    <span className="text-sm sm:text-base font-medium text-gray-900">{water.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Step 14 - Roleta "Rigged" (Vencedor Fixo com aparência Aleatória)
  if (step === 14) {
    // Configuração dos prêmios
    // O prêmio "100% BÔNUS" é o alvo fixo.
    const prizes = [
      {
        id: 1,
        name: "Guia Completo",
        emoji: "📘",
        color: "#3b82f6", // Azul
        textColor: "text-white",
      },
      {
        id: 2,
        name: "100% BÔNUS", // ALVO (Index 1)
        emoji: "🎁",
        color: "#fbbf24", // Dourado (Destaque visual)
        textColor: "text-amber-900",
      },
      {
        id: 3,
        name: "Cardápio Fit",
        emoji: "🥗",
        color: "#10b981", // Verde
        textColor: "text-white",
      },
      {
        id: 4,
        name: "Treino Casa",
        emoji: "💪",
        color: "#6366f1", // Roxo
        textColor: "text-white",
      },
      {
        id: 5,
        name: "Sucos Detox",
        emoji: "🍋",
        color: "#8b5cf6", // Violeta
        textColor: "text-white",
      },
      {
        id: 6,
        name: "Planner",
        emoji: "📅",
        color: "#ec4899", // Rosa
        textColor: "text-white",
      },
    ]

    // --- A MÁGICA DO DISFARCE ---
    // Definimos manualmente quem ganha. No array acima, "100% BÔNUS" é o índice 1.
    const winningIndex = 1

    // Tamanho de cada fatia em graus (360 / 6 = 60 graus)
    const segmentSize = 360 / prizes.length

    // Cria o visual da roleta com gradiente cônico (impossível de quebrar/ficar torto)
    const wheelGradient = `conic-gradient(
      ${prizes
        .map(
          (prize, index) => `${prize.color} ${index * (100 / prizes.length)}% ${(index + 1) * (100 / prizes.length)}%`,
        )
        .join(", ")}
    )`

    const spinWheel = () => {
      if (isSpinning) return
      setIsSpinning(true)

      // 1. Definição de Voltas:
      // Gira pelo menos 5 vezes (1800 graus) para dar suspense e parecer real.
      const fullSpins = 5 * 360

      // 2. Cálculo do Alvo:
      // Onde está o centro do prêmio vencedor AGORA (antes de girar)?
      // Ex: Se é o índice 1, o centro está em 90 graus (60 + 30).
      const prizeCenterAngle = winningIndex * segmentSize + segmentSize / 2

      // 3. O "Disfarce" (Offset Aleatório):
      // Adiciona uma variação aleatória entre -20 e +20 graus.
      // Como a fatia tem 60 graus, +/- 20 graus garante que a agulha caia dentro da fatia,
      // mas nunca no mesmo lugar, parecendo 100% orgânico.
      const randomOffset = Math.floor(Math.random() * 40) - 20

      // 4. Rotação Final:
      // A roleta gira no sentido horário. Para trazer o prêmio (que está em prizeCenterAngle)
      // até o topo (0 graus), precisamos girar (360 - prizeCenterAngle).
      const finalRotation = fullSpins + (360 - prizeCenterAngle) + randomOffset

      setWheelRotation(finalRotation)

      // Timing da animação
      setTimeout(() => {
        setPrizeWon("complete")
        setShowConfetti(true)
        setShowWinMessage(true)
        setIsSpinning(false)

        setTimeout(() => {
          setShowConfetti(false)
          setShowWinMessage(false)
          setStep(step + 1)
        }, 3500)
      }, 5000) // 5 segundos de giro
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50 flex flex-col overflow-x-hidden relative">
        {/* Confetes (Só aparecem na vitória) */}
        {showConfetti && (
          <div className="fixed inset-0 z-50 pointer-events-none">
            <div className="absolute inset-0 animate-confetti">
              {[...Array(80)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 animate-fall"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `-${Math.random() * 20}%`,
                    backgroundColor: ["#22c55e", "#fbbf24", "#ef4444", "#3b82f6", "#ec4899"][
                      Math.floor(Math.random() * 5)
                    ],
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${2 + Math.random() * 2}s`,
                    transform: `rotate(${Math.random() * 360}deg)`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Modal de Vitória (Pop-up final) */}
        {showWinMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-fade-in p-4 backdrop-blur-sm">
            <Card className="max-w-lg mx-4 p-8 space-y-6 shadow-2xl border-4 border-amber-400 bg-white animate-scale-in relative overflow-hidden">
              <div className="text-center space-y-6">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full animate-bounce shadow-lg">
                  <Gift className="h-12 w-12 text-green-600" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tight">Parabéns!</h2>
                  <p className="text-gray-500 font-medium">A sorte está ao seu lado!</p>
                </div>
                <div className="bg-gradient-to-r from-amber-400 to-yellow-500 text-white p-6 rounded-2xl shadow-xl transform scale-105">
                  <p className="text-3xl font-black tracking-wider drop-shadow-md">100% DE BÔNUS</p>
                  <div className="w-full h-0.5 bg-white/30 my-2"></div>
                  <p className="text-lg font-semibold text-amber-50">Pacote Completo Liberado</p>
                </div>
                <p className="text-xs text-red-500 font-bold mt-4 animate-pulse">⏳ Aproveite antes que expire!</p>
              </div>
            </Card>
          </div>
        )}

        {/* Barra de Progresso */}
        <div className="w-full bg-gray-200 h-2 shadow-inner">
          <div className="bg-green-600 h-2 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        <div className="flex-1 flex items-center justify-center p-4 py-8">
          <div className="max-w-3xl w-full space-y-8">
            <div className="text-center space-y-4 animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-black text-white px-6 py-2 rounded-full text-sm font-bold shadow-xl">
                <Sparkles className="h-4 w-4 text-yellow-400" />
                BÔNUS ESPECIAL
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight">
                Gire a Roleta da <span className="text-green-600">Sorte</span>
              </h1>
              <p className="text-gray-500 text-sm md:text-base">Tente ganhar um desconto exclusivo para sua jornada.</p>
            </div>

            {/* Container da Roleta */}
            <div className="relative py-4 flex justify-center">
              <Card className="p-4 bg-white border border-gray-100 shadow-2xl rounded-3xl relative overflow-hidden w-full max-w-[400px]">
                {/* Aviso de Segurança */}
                <div className="absolute top-0 left-0 w-full bg-amber-50 py-2 text-center border-b border-amber-100 z-10">
                  <p className="text-amber-800 text-[10px] sm:text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    Sessão Segura • 1 Giro Disponível
                  </p>
                </div>

                <div className="mt-8 flex flex-col items-center justify-center space-y-8">
                  {/* A ROLETA (SÓLIDA) */}
                  <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px]">
                    {/* Seta/Ponteiro FIXO no Topo */}
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20 filter drop-shadow-lg">
                      <div className="w-8 h-10 bg-red-600" style={{ clipPath: "polygon(100% 0, 0 0, 50% 100%)" }}></div>
                    </div>

                    {/* Disco que Gira */}
                    <div
                      className="w-full h-full rounded-full relative shadow-[0_0_20px_rgba(0,0,0,0.15)] border-[8px] border-white ring-1 ring-gray-200"
                      style={{
                        background: wheelGradient,
                        // Curva de Bezier personalizada para simular fricção real (começa rápido, termina lento)
                        transition: isSpinning ? "transform 5s cubic-bezier(0.25, 0.1, 0.25, 1)" : "none",
                        transform: `rotate(${wheelRotation}deg)`,
                      }}
                    >
                      {/* Itens dentro da roleta */}
                      {prizes.map((prize, index) => {
                        // Calcula o ângulo para centralizar o texto no meio da fatia
                        const rotation = index * segmentSize + segmentSize / 2
                        return (
                          <div
                            key={prize.id}
                            className="absolute top-0 left-0 w-full h-full pointer-events-none"
                            style={{
                              transform: `rotate(${rotation}deg)`,
                            }}
                          >
                            <div
                              className="absolute top-0 left-1/2 -translate-x-1/2 pt-5 sm:pt-6 text-center"
                              style={{ width: "90px" }}
                            >
                              <span className="text-3xl sm:text-4xl drop-shadow-sm block transform transition-transform hover:scale-110">
                                {prize.emoji}
                              </span>
                              <span
                                className={`text-[10px] sm:text-xs font-bold uppercase leading-tight block ${prize.textColor} drop-shadow-md mt-1 px-1`}
                              >
                                {prize.name}
                              </span>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    {/* Botão Central (Hub) */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-gray-50 z-10">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <span className="text-gray-300 font-bold text-xs">GO</span>
                      </div>
                    </div>
                  </div>

                  {/* Botão de Ação */}
                  <Button
                    onClick={spinWheel}
                    disabled={isSpinning}
                    className="w-full bg-gradient-to-b from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white py-7 text-xl rounded-2xl shadow-[0_4px_0_rgb(21,128,61)] active:shadow-none active:translate-y-1 transition-all font-black border-t border-green-400 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSpinning ? "BOA SORTE..." : "GIRAR ROLETA GRÁTIS"}
                  </Button>
                </div>
              </Card>
            </div>

            <p className="text-center text-xs text-gray-400">
              © Gelatina Bariátrica Protocol - Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Step 15 (was 14) - Bonus Reveal Page
  if (step === 15) {
    const allBonuses = [
      { id: 1, name: "Guia da Gelatina Bariátrica", subtitle: "Guia completo passo a passo", emoji: "📋" },
      { id: 2, name: "Cardápio Inteligente", subtitle: "Plano alimentar personalizado", emoji: "🥗" },
      { id: 3, name: "Guia de Treino", subtitle: "Exercícios adaptados para você", emoji: "💪" },
      { id: 4, name: "Receitas Detox", subtitle: "30 receitas de chás poderosos", emoji: "🍵" },
      { id: 5, name: "Planner Saudável", subtitle: "Acompanhe sua evolução diária", emoji: "📋" },
      { id: 6, name: "Desafio 30 Dias Premium", subtitle: "Comunidade exclusiva + suporte", emoji: "🏃‍♀️" },
    ]

    if (revealedBonuses.length < allBonuses.length) {
      setTimeout(() => {
        setRevealedBonuses([...revealedBonuses, allBonuses[revealedBonuses.length].id])
      }, 800)
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="fixed inset-0 z-0 pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 animate-fall"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-${Math.random() * 20}%`,
                backgroundColor: ["#22c55e", "#fbbf24", "#ef4444", "#3b82f6", "#ec4899"][Math.floor(Math.random() * 5)],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          ))}
        </div>

        <Card className="max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border-4 border-green-500 bg-white relative z-10 animate-scale-in">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-green-500 to-green-700 rounded-full shadow-lg animate-pulse">
              <Gift className="h-10 w-10 sm:h-12 sm:w-12 text-white" />
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 text-balance">
              🎉 Parabéns! Você Desbloqueou:
            </h2>

            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-5 sm:p-6 rounded-2xl shadow-lg">
              <p className="text-2xl sm:text-3xl font-bold mb-2">100% DE BÔNUS!</p>
              <p className="text-lg sm:text-xl font-semibold">💰 Pacote Completo 💰</p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-center font-bold text-base sm:text-lg text-gray-900">Seus bônus exclusivos:</p>
            {allBonuses.map((bonus) => (
              <div
                key={bonus.id}
                className={`flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl border-2 transition-all duration-500 touch-manipulation ${
                  revealedBonuses.includes(bonus.id)
                    ? "bg-green-50 border-green-500 opacity-100 translate-x-0"
                    : "bg-gray-100 border-gray-300 opacity-30 translate-x-[-20px]"
                }`}
              >
                <div className="flex-shrink-0 text-2xl sm:text-3xl">{bonus.emoji}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 text-sm sm:text-base">{bonus.name}</p>
                  <p className="text-xs sm:text-sm text-gray-600">{bonus.subtitle}</p>
                </div>
                {revealedBonuses.includes(bonus.id) && (
                  <Check className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 animate-scale-in flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          {revealedBonuses.length === allBonuses.length && (
            <div className="space-y-4 animate-fade-in">
              <div className="bg-amber-50 border-2 border-amber-300 p-5 sm:p-6 rounded-xl text-center">
                <p className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 text-balance">
                  Você quer receber seus bônus hoje?
                </p>
                <p className="text-xs sm:text-sm text-gray-600">Esta é uma oferta única e expira em breve!</p>
              </div>

              <Button
                onClick={() => setStep(step + 1)}
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-7 sm:py-8 text-base sm:text-lg rounded-full font-bold shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 touch-manipulation"
              >
                ✅ Sim, quero receber agora!
              </Button>
            </div>
          )}
        </Card>
      </div>
    )
  }

  // Step 16 (was 15) - Loading Page
  if (step === 16) {
    if (!isLoading) {
      setIsLoading(true)
      setLoadingProgress(0)
      let currentProgress = 0
      const interval = setInterval(() => {
        currentProgress += 2
        setLoadingProgress(currentProgress)
        if (currentProgress >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsLoading(false)
            setStep(step + 1)
          }, 500)
        }
      }, 80)
    }

    const loadingSteps = [
      { progress: 15, text: "Analisando seu peso atual..." },
      { progress: 30, text: "Calculando seu IMC..." },
      { progress: 45, text: "Selecionando nutrientes ideais..." },
      { progress: 60, text: "Ajustando dosagem personalizada..." },
      { progress: 75, text: "Preparando seu protocolo..." },
      { progress: 90, text: "Liberando seus bônus exclusivos..." },
      { progress: 100, text: "✅ Tudo pronto!" },
    ]

    const currentStep = loadingSteps.filter((s) => s.progress <= loadingProgress).pop()

    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
        <div className="max-w-lg w-full space-y-8 animate-fade-in">
          <div className="text-center">
            <Image
              src="/logo.png"
              alt="Gelatina Bariátrica Logo"
              width={120}
              height={120}
              className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              priority
            />
          </div>

          <Card className="p-8 space-y-8 shadow-xl">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full animate-pulse">
                <Sparkles className="h-10 w-10 text-green-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Preparando sua fórmula personalizada...</h2>
              <p className="text-gray-600">Estamos analisando seus dados e criando o protocolo perfeito para você!</p>
            </div>

            <div className="space-y-4">
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>

              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{loadingProgress}%</p>
                <p className="text-sm text-gray-600 mt-2 animate-pulse">{currentStep?.text || "Processando..."}</p>
              </div>
            </div>

            <div className="space-y-3">
              {loadingSteps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                    loadingProgress >= step.progress ? "bg-green-50 border border-green-200" : "bg-gray-50 opacity-40"
                  }`}
                >
                  {loadingProgress >= step.progress ? (
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                  ) : (
                    <div className="h-5 w-5 border-2 border-gray-300 rounded-full flex-shrink-0" />
                  )}
                  <p
                    className={`text-sm ${loadingProgress >= step.progress ? "text-gray-900 font-medium" : "text-gray-500"}`}
                  >
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <p className="text-center text-sm text-gray-500">⏱️ Isso levará apenas alguns segundos...</p>
        </div>
      </div>
    )
  }

  // Step 17 (was 16) - Final Page
  if (step === 17) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4 py-8">
        <div className="max-w-md w-full space-y-6 animate-fade-in">
          <div className="text-center">
            <Image
              src="/logo.png"
              alt="Gelatina Bariátrica Logo"
              width={120}
              height={120}
              className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              priority
            />
          </div>

          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold text-gray-900">
              {formData.name}, pronta para <span className="text-green-600">emagrecer de verdade</span>?
            </h1>
            <p className="text-sm text-gray-600">O corpo que você sonha está a 30 dias de distância.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4 border-2 border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Peso Atual</p>
              <p className="text-3xl font-bold text-red-600">{formData.currentWeight}kg</p>
            </Card>
            <Card className="p-4 border-2 border-green-500 bg-green-50">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-gray-700 font-medium">Peso Objetivo</p>
                <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded-full font-bold">ALCANÇÁVEL</span>
              </div>
              <p className="text-3xl font-bold text-green-600">{formData.goalWeight}kg</p>
            </Card>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium text-gray-700">Meta de Emagrecimento Saudável</p>
              <p className="text-sm font-bold text-green-600">
                {Math.round(((formData.currentWeight - formData.goalWeight) / formData.currentWeight) * 100)}%
              </p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-600 h-3 rounded-full transition-all"
                style={{
                  width: `${Math.round(((formData.currentWeight - formData.goalWeight) / formData.currentWeight) * 100)}%`,
                }}
              />
            </div>
            <p className="text-xs text-gray-500 text-center">
              Sua meta é perder <span className="font-bold">{calculateWeightLoss()}kg</span> de forma saudável. Nós
              vamos te ajudar!
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 text-center">Como funciona a Gelatina Bariátrica?</h2>

            <div className="grid grid-cols-2 gap-3">
              <Card className="p-4 space-y-2 border border-gray-200">
                <div className="text-3xl">💊</div>
                <p className="text-sm font-bold text-gray-900">Receita Natural Potente</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Ingredientes naturais que acionam sua queima de gordura como os medicamentos caros.
                </p>
              </Card>

              <Card className="p-4 space-y-2 border border-gray-200">
                <div className="text-3xl">✨</div>
                <p className="text-sm font-bold text-gray-900">Desbloqueia o Corpo</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Elimina gases acumulados, reduz o inchaço e aumenta sua energia. Saciedade por mais tempo.
                </p>
              </Card>

              <Card className="p-4 space-y-2 border border-gray-200">
                <div className="text-3xl">🏠</div>
                <p className="text-sm font-bold text-gray-900">Cardápio Inteligente</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Acompanhado passo a passo sobre dietas sem medicamentos, sem fórmulas complicadas. Tudo natural e
                  barato.
                </p>
              </Card>

              <Card className="p-4 space-y-2 border border-gray-200">
                <div className="text-3xl">💪</div>
                <p className="text-sm font-bold text-gray-900">Treino em Casa (5min/dia)</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Exercícios simples e eficazes que aceleram o metabolismo sem academias caras.
                </p>
              </Card>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-gray-900 text-center">Ao Garantir Sua Gelatina Bariátrica Hoje</h3>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 font-bold text-xs">24h</span>
                </div>
                <p className="text-gray-700">
                  <span className="font-bold">Perda consciente e sustentável:</span> resultado sensível já nos primeiros
                  dias.
                </p>
              </div>

              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold text-xs">48h</span>
                </div>
                <p className="text-gray-700">
                  <span className="font-bold">Redução de 80kg:</span> Monitoramento diário sobre resultados de
                  emagrecimento.
                </p>
              </div>

              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600 font-bold">⚡</span>
                </div>
                <p className="text-gray-700">
                  <span className="font-bold">Emagrecimento induzido:</span> Controle moderado de gordura nas células
                  sem drogas.
                </p>
              </div>

              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="text-amber-600 font-bold">🛡️</span>
                </div>
                <p className="text-gray-700">
                  <span className="font-bold">Energiza e revitaliza:</span> Acelere seu metabolismo e tenha mais alegria
                  por mais tempo.
                </p>
              </div>
            </div>
          </div>

          <Card className="p-6 bg-green-50 border-2 border-green-500 space-y-3">
            <h3 className="text-base font-bold text-gray-900 text-center mb-3">Tudo que você vai receber hoje:</h3>

            <div className="space-y-2 text-sm">
              {[
                "Protocolo da Gelatina Personalizado",
                "Plano de Perda Exclusivo (0 meds)",
                "Cardápio Balanceado com Emagrecimento Rápido",
                "Chás Detox + Sucos Termogênicos (PDF)",
                "Guia de Jejum Intermitente de emergência",
                "Checklists Exclusiva do Metabolizador Ativo",
                "Acesse via Celular ou computador",
                "Suporte Direto e Atualizações Ilimitadas de conteúdo",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </Card>

          <div className="space-y-4">
            <div className="text-center space-y-2">
              <p className="text-sm text-gray-500 line-through">De R$ 297,00</p>
              <div className="space-y-1">
                <p className="text-xs text-gray-600">por apenas</p>
                <p className="text-5xl font-bold text-green-600">R$ 37,25</p>
                <p className="text-sm text-gray-600">ou 12x de R$ 3,60 sem juros</p>
              </div>
            </div>

            <Button
              onClick={() => (window.location.href = "https://pay.cakto.com.br/32bzedf_404377")}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg rounded-full shadow-lg font-bold"
            >
              QUERO HOJE AGORA! →
            </Button>

            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <span className="inline-flex items-center gap-1">
                <span className="text-green-600">🔒</span> Compra 100% protegida
              </span>
              <span>•</span>
              <span>7 dias para pedir reembolso</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Step 18 (this seems to be a duplicate of step 17, assuming it's meant to be the final step after some logic, but for merging, I'll keep it as is)
  if (step === 18) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4 py-8">
        <div className="max-w-md w-full space-y-6 animate-fade-in">
          <div className="text-center">
            <Image
              src="/logo.png"
              alt="Gelatina Bariátrica Logo"
              width={120}
              height={120}
              className="mx-auto w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              priority
            />
          </div>

          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold text-gray-900">
              {formData.name}, pronta para <span className="text-green-600">emagrecer de verdade</span>?
            </h1>
            <p className="text-sm text-gray-600">O corpo que você sonha está a 30 dias de distância.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4 border-2 border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Peso Atual</p>
              <p className="text-3xl font-bold text-red-600">{formData.currentWeight}kg</p>
            </Card>
            <Card className="p-4 border-2 border-green-500 bg-green-50">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-gray-700 font-medium">Peso Objetivo</p>
                <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded-full font-bold">ALCANÇÁVEL</span>
              </div>
              <p className="text-3xl font-bold text-green-600">{formData.goalWeight}kg</p>
            </Card>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium text-gray-700">Meta de Emagrecimento Saudável</p>
              <p className="text-sm font-bold text-green-600">
                {Math.round(((formData.currentWeight - formData.goalWeight) / formData.currentWeight) * 100)}%
              </p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-600 h-3 rounded-full transition-all"
                style={{
                  width: `${Math.round(((formData.currentWeight - formData.goalWeight) / formData.currentWeight) * 100)}%`,
                }}
              />
            </div>
            <p className="text-xs text-gray-500 text-center">
              Sua meta é perder <span className="font-bold">{calculateWeightLoss()}kg</span> de forma saudável. Nós
              vamos te ajudar!
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 text-center">Como funciona a Gelatina Bariátrica?</h2>

            <div className="grid grid-cols-2 gap-3">
              <Card className="p-4 space-y-2 border border-gray-200">
                <div className="text-3xl">💊</div>
                <p className="text-sm font-bold text-gray-900">Receita Natural Potente</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Ingredientes naturais que acionam sua queima de gordura como os medicamentos caros.
                </p>
              </Card>

              <Card className="p-4 space-y-2 border border-gray-200">
                <div className="text-3xl">✨</div>
                <p className="text-sm font-bold text-gray-900">Desbloqueia o Corpo</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Elimina gases acumulados, reduz o inchaço e aumenta sua energia. Saciedade por mais tempo.
                </p>
              </Card>

              <Card className="p-4 space-y-2 border border-gray-200">
                <div className="text-3xl">🏠</div>
                <p className="text-sm font-bold text-gray-900">Cardápio Inteligente</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Acompanhado passo a passo sobre dietas sem medicamentos, sem fórmulas complicadas. Tudo natural e
                  barato.
                </p>
              </Card>

              <Card className="p-4 space-y-2 border border-gray-200">
                <div className="text-3xl">💪</div>
                <p className="text-sm font-bold text-gray-900">Treino em Casa (5min/dia)</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Exercícios simples e eficazes que aceleram o metabolismo sem academias caras.
                </p>
              </Card>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-gray-900 text-center">Ao Garantir Sua Gelatina Bariátrica Hoje</h3>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 font-bold text-xs">24h</span>
                </div>
                <p className="text-gray-700">
                  <span className="font-bold">Perda consciente e sustentável:</span> resultado sensível já nos primeiros
                  dias.
                </p>
              </div>

              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold text-xs">48h</span>
                </div>
                <p className="text-gray-700">
                  <span className="font-bold">Redução de 80kg:</span> Monitoramento diário sobre resultados de
                  emagrecimento.
                </p>
              </div>

              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600 font-bold">⚡</span>
                </div>
                <p className="text-gray-700">
                  <span className="font-bold">Emagrecimento induzido:</span> Controle moderado de gordura nas células
                  sem drogas.
                </p>
              </div>

              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="text-amber-600 font-bold">🛡️</span>
                </div>
                <p className="text-gray-700">
                  <span className="font-bold">Energiza e revitaliza:</span> Acelere seu metabolismo e tenha mais alegria
                  por mais tempo.
                </p>
              </div>
            </div>
          </div>

          <Card className="p-6 bg-green-50 border-2 border-green-500 space-y-3">
            <h3 className="text-base font-bold text-gray-900 text-center mb-3">Tudo que você vai receber hoje:</h3>

            <div className="space-y-2 text-sm">
              {[
                "Protocolo da Gelatina Personalizado",
                "Plano de Perda Exclusivo (0 meds)",
                "Cardápio Balanceado com Emagrecimento Rápido",
                "Chás Detox + Sucos Termogênicos (PDF)",
                "Guia de Jejum Intermitente de emergência",
                "Checklists Exclusiva do Metabolizador Ativo",
                "Acesse via Celular ou computador",
                "Suporte Direto e Atualizações Ilimitadas de conteúdo",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </Card>

          <div className="space-y-4">
            <div className="text-center space-y-2">
              <p className="text-sm text-gray-500 line-through">De R$ 297,00</p>
              <div className="space-y-1">
                <p className="text-xs text-gray-600">por apenas</p>
                <p className="text-5xl font-bold text-green-600">R$ 37,25</p>
                <p className="text-sm text-gray-600">ou 12x de R$ 3,60 sem juros</p>
              </div>
            </div>

            <Button
              onClick={() => (window.location.href = "https://pay.cakto.com.br/32bzedf_404377")}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg rounded-full shadow-lg font-bold"
            >
              QUERO HOJE AGORA! →
            </Button>

            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <span className="inline-flex items-center gap-1">
                <span className="text-green-600">🔒</span> Compra 100% protegida
              </span>
              <span>•</span>
              <span>7 dias para pedir reembolso</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
