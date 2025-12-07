"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ChevronRight, ChevronLeft, CheckCircle2, XCircle, Trophy } from "lucide-react"
import Link from "next/link"

const exercises = [
  {
    id: 1,
    type: "multiple-choice",
    question: 'Qual é a pronúncia correta da letra "C" em inglês?',
    options: [
      { id: "a", text: "/ce/", label: "cê (como em português)" },
      { id: "b", text: "/siː/", label: "si" },
      { id: "c", text: "/ki/", label: "ki" },
      { id: "d", text: "/se/", label: "sê" },
    ],
    correct: "b",
    explanation: 'A letra C em inglês é pronunciada como "si" (/siː/), diferente do português onde falamos "cê".',
  },
  {
    id: 2,
    type: "multiple-choice",
    question: 'Como se pronuncia a letra "W" em inglês?',
    options: [
      { id: "a", text: "dâblio", label: "dâblio" },
      { id: "b", text: "dâbou-iu", label: "dâbou-iu (double-u)" },
      { id: "c", text: "ve-duplo", label: "ve-duplo" },
      { id: "d", text: "uu", label: "uu" },
    ],
    correct: "b",
    explanation: 'A letra W é pronunciada "dâbou-iu" (double-u), que significa "U duplo".',
  },
  {
    id: 3,
    type: "fill-blank",
    question: 'Complete: A letra "H" em inglês é pronunciada como _____',
    answer: "éitch",
    placeholder: "Digite a pronúncia",
    explanation: 'A letra H é pronunciada "éitch" (/eɪtʃ/) em inglês.',
  },
  {
    id: 4,
    type: "multiple-choice",
    question: "Qual letra tem som diferente do português: B, D, G ou V?",
    options: [
      { id: "a", text: "B", label: "B" },
      { id: "b", text: "D", label: "D" },
      { id: "c", text: "G", label: 'G (som de "dji")' },
      { id: "d", text: "V", label: "V" },
    ],
    correct: "c",
    explanation:
      'A letra G tem pronúncia diferente: "dji" (/dʒiː/) em inglês, enquanto B, D e V são similares ao português.',
  },
  {
    id: 5,
    type: "multiple-choice",
    question: 'A letra "Y" em inglês soa como:',
    options: [
      { id: "a", text: "i-grego", label: "i-grego (como em português)" },
      { id: "b", text: "uai", label: "uai (/waɪ/)" },
      { id: "c", text: "ié", label: "ié" },
      { id: "d", text: "ípsilon", label: "ípsilon" },
    ],
    correct: "b",
    explanation: 'A letra Y é pronunciada "uai" (/waɪ/) em inglês, diferente do português.',
  },
]

export default function ExerciciosAlfabetoPage() {
  const [currentExercise, setCurrentExercise] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showFeedback, setShowFeedback] = useState<Record<number, boolean>>({})
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)

  const exercise = exercises[currentExercise]

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [exercise.id]: value })
  }

  const checkAnswer = () => {
    const userAnswer = answers[exercise.id]?.toLowerCase().trim()
    const correctAnswer = exercise.type === "multiple-choice" ? exercise.correct : exercise.answer?.toLowerCase().trim()

    const isCorrect = userAnswer === correctAnswer

    if (isCorrect && !showFeedback[exercise.id]) {
      setScore(score + 1)
    }

    setShowFeedback({ ...showFeedback, [exercise.id]: true })
  }

  const nextExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1)
    } else {
      setCompleted(true)
    }
  }

  const previousExercise = () => {
    if (currentExercise > 0) {
      setCurrentExercise(currentExercise - 1)
    }
  }

  const isCorrect = () => {
    const userAnswer = answers[exercise.id]?.toLowerCase().trim()
    const correctAnswer = exercise.type === "multiple-choice" ? exercise.correct : exercise.answer?.toLowerCase().trim()
    return userAnswer === correctAnswer
  }

  if (completed) {
    const percentage = Math.round((score / exercises.length) * 100)
    return (
      <div className="min-h-screen p-6 bg-muted/30 flex items-center justify-center">
        <Card className="max-w-2xl w-full">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Trophy className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-3xl">Exercícios Concluídos!</CardTitle>
            <CardDescription>Confira seu desempenho</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-2">
              <div className="text-5xl font-bold text-primary">{percentage}%</div>
              <p className="text-muted-foreground">
                Você acertou {score} de {exercises.length} questões
              </p>
            </div>

            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <p className="text-sm font-medium mb-2">💡 Feedback:</p>
              <p className="text-sm text-muted-foreground">
                {percentage >= 80
                  ? "Excelente! Você dominou o alfabeto inglês. Continue assim!"
                  : percentage >= 60
                    ? "Bom trabalho! Revise as questões erradas para melhorar ainda mais."
                    : "Continue praticando! Releia o conteúdo e tente novamente."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => {
                  setCurrentExercise(0)
                  setAnswers({})
                  setShowFeedback({})
                  setScore(0)
                  setCompleted(false)
                }}
              >
                Refazer Exercícios
              </Button>
              <Button asChild className="flex-1">
                <Link href="/module/numeros">
                  Próximo Módulo: Números
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6 bg-muted/30">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Início
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/module/alfabeto" className="hover:text-foreground">
              Alfabeto
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Exercícios</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Exercícios - Alfabeto</h1>
              <p className="text-muted-foreground">
                Questão {currentExercise + 1} de {exercises.length}
              </p>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {score} / {exercises.length}
            </Badge>
          </div>
        </div>

        {/* Exercise Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{exercise.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {exercise.type === "multiple-choice" && (
              <RadioGroup
                value={answers[exercise.id]}
                onValueChange={handleAnswer}
                disabled={showFeedback[exercise.id]}
              >
                <div className="space-y-3">
                  {exercise.options?.map((option) => (
                    <div
                      key={option.id}
                      className={`flex items-center space-x-3 p-4 rounded-lg border transition-colors ${
                        showFeedback[exercise.id]
                          ? option.id === exercise.correct
                            ? "bg-green-50 border-green-500 dark:bg-green-950"
                            : answers[exercise.id] === option.id
                              ? "bg-red-50 border-red-500 dark:bg-red-950"
                              : "bg-muted/50"
                          : "hover:bg-accent cursor-pointer"
                      }`}
                    >
                      <RadioGroupItem value={option.id} id={option.id} />
                      <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                        {option.label}
                      </Label>
                      {showFeedback[exercise.id] && option.id === exercise.correct && (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      )}
                      {showFeedback[exercise.id] &&
                        option.id !== exercise.correct &&
                        answers[exercise.id] === option.id && <XCircle className="h-5 w-5 text-red-600" />}
                    </div>
                  ))}
                </div>
              </RadioGroup>
            )}

            {exercise.type === "fill-blank" && (
              <div className="space-y-3">
                <Input
                  value={answers[exercise.id] || ""}
                  onChange={(e) => handleAnswer(e.target.value)}
                  placeholder={exercise.placeholder}
                  disabled={showFeedback[exercise.id]}
                  className="text-lg"
                />
              </div>
            )}

            {showFeedback[exercise.id] && (
              <div
                className={`p-4 rounded-lg border ${
                  isCorrect()
                    ? "bg-green-50 border-green-500 dark:bg-green-950"
                    : "bg-red-50 border-red-500 dark:bg-red-950"
                }`}
              >
                <div className="flex items-start gap-3">
                  {isCorrect() ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-medium mb-1">{isCorrect() ? "Correto!" : "Incorreto"}</p>
                    <p className="text-sm text-muted-foreground">{exercise.explanation}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={previousExercise} disabled={currentExercise === 0}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Anterior
              </Button>

              {!showFeedback[exercise.id] ? (
                <Button onClick={checkAnswer} disabled={!answers[exercise.id]}>
                  Verificar Resposta
                </Button>
              ) : (
                <Button onClick={nextExercise}>
                  {currentExercise === exercises.length - 1 ? "Finalizar" : "Próxima"}
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
