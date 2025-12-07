"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Volume2, ChevronRight, BookOpen } from "lucide-react"
import Link from "next/link"

const alphabet = [
  { letter: "A", pronunciation: "/eɪ/", example: "Apple (maçã)", sound: "semelhante ao português" },
  { letter: "B", pronunciation: "/biː/", example: "Boy (menino)", sound: "igual ao português" },
  { letter: "C", pronunciation: "/siː/", example: "Cat (gato)", sound: 'diferente - som de "si"' },
  { letter: "D", pronunciation: "/diː/", example: "Dog (cachorro)", sound: "igual ao português" },
  { letter: "E", pronunciation: "/iː/", example: "Elephant (elefante)", sound: 'som de "i" longo' },
  { letter: "F", pronunciation: "/ɛf/", example: "Fish (peixe)", sound: "éfi" },
  { letter: "G", pronunciation: "/dʒiː/", example: "Girl (menina)", sound: 'som de "dji"' },
  { letter: "H", pronunciation: "/eɪtʃ/", example: "Hat (chapéu)", sound: "éitch" },
  { letter: "I", pronunciation: "/aɪ/", example: "Ice (gelo)", sound: 'som de "ai"' },
  { letter: "J", pronunciation: "/dʒeɪ/", example: "Jump (pular)", sound: "djei" },
  { letter: "K", pronunciation: "/keɪ/", example: "Kite (pipa)", sound: "kei" },
  { letter: "L", pronunciation: "/ɛl/", example: "Lion (leão)", sound: "éu" },
  { letter: "M", pronunciation: "/ɛm/", example: "Moon (lua)", sound: "ém" },
  { letter: "N", pronunciation: "/ɛn/", example: "Nose (nariz)", sound: "én" },
  { letter: "O", pronunciation: "/oʊ/", example: "Orange (laranja)", sound: "ou" },
  { letter: "P", pronunciation: "/piː/", example: "Pen (caneta)", sound: "pi" },
  { letter: "Q", pronunciation: "/kjuː/", example: "Queen (rainha)", sound: "kiu" },
  { letter: "R", pronunciation: "/ɑːr/", example: "Red (vermelho)", sound: "ar" },
  { letter: "S", pronunciation: "/ɛs/", example: "Sun (sol)", sound: "és" },
  { letter: "T", pronunciation: "/tiː/", example: "Tree (árvore)", sound: "ti" },
  { letter: "U", pronunciation: "/juː/", example: "Umbrella (guarda-chuva)", sound: "iu" },
  { letter: "V", pronunciation: "/viː/", example: "Van (van)", sound: "vi" },
  { letter: "W", pronunciation: "/ˈdʌbəl.juː/", example: "Water (água)", sound: "dâbou-iu" },
  { letter: "X", pronunciation: "/ɛks/", example: "Box (caixa)", sound: "éks" },
  { letter: "Y", pronunciation: "/waɪ/", example: "Yellow (amarelo)", sound: "uai" },
  { letter: "Z", pronunciation: "/ziː/", example: "Zoo (zoológico)", sound: "zi" },
]

export default function AlfabetoPage() {
  const [playingLetter, setPlayingLetter] = useState<string | null>(null)

  const playSound = (letter: string) => {
    setPlayingLetter(letter)
    // Simular áudio
    setTimeout(() => setPlayingLetter(null), 1000)
  }

  return (
    <div className="min-h-screen p-6 bg-muted/30">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Início
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/" className="hover:text-foreground">
              Fundamentos Básicos
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Alfabeto e Pronúncia</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-2">Alfabeto e Pronúncia</h1>
            <p className="text-lg text-muted-foreground">
              Aprenda as 26 letras do alfabeto inglês e suas pronúncias corretas
            </p>
          </div>
        </div>

        {/* Introduction */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Introdução
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              O alfabeto inglês possui as mesmas 26 letras que o português, mas a pronúncia de muitas letras é
              diferente. Dominar o alfabeto é fundamental para soletrar palavras, entender ditados e comunicar-se
              claramente.
            </p>
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm font-medium mb-2">💡 Dica:</p>
              <p className="text-sm text-muted-foreground">
                Clique no botão de áudio ao lado de cada letra para ouvir a pronúncia correta. Pratique repetindo em voz
                alta!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Alphabet Grid */}
        <Card>
          <CardHeader>
            <CardTitle>O Alfabeto</CardTitle>
            <CardDescription>Clique no ícone de som para ouvir a pronúncia</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {alphabet.map((item) => (
                <div key={item.letter} className="p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">{item.letter}</span>
                      </div>
                      <div>
                        <p className="font-mono text-sm text-muted-foreground">{item.pronunciation}</p>
                        <Badge variant="outline" className="mt-1 text-xs">
                          {item.sound}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => playSound(item.letter)}
                      className={playingLetter === item.letter ? "text-primary" : ""}
                    >
                      <Volume2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium">Ex:</span> {item.example}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tips */}
        <Card>
          <CardHeader>
            <CardTitle>Dicas de Memorização</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sm font-bold text-primary">1</span>
                </div>
                <div>
                  <p className="font-medium mb-1">Letras Circuladas (Som Similar ao Português)</p>
                  <p className="text-sm text-muted-foreground">
                    B, D, P, T, V - Essas letras têm pronúncia muito parecida com o português!
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sm font-bold text-primary">2</span>
                </div>
                <div>
                  <p className="font-medium mb-1">Apelidos para Facilitar</p>
                  <p className="text-sm text-muted-foreground">
                    W = "Dâbou-iu" (double-u), Y = "Uai", G = "Dji" - Crie associações com sons do português
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sm font-bold text-primary">3</span>
                </div>
                <div>
                  <p className="font-medium mb-1">Pratique Soletrando</p>
                  <p className="text-sm text-muted-foreground">
                    Soletre seu nome, cidade e palavras do dia a dia para fixar o alfabeto
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button variant="outline" asChild>
            <Link href="/">Voltar ao Início</Link>
          </Button>
          <Button asChild>
            <Link href="/module/alfabeto/exercicios">
              Próximo: Exercícios
              <ChevronRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
