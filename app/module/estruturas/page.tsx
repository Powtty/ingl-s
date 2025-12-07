import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight, BookOpen } from "lucide-react"
import Link from "next/link"

export default function EstruturasPage() {
  const topics = [
    {
      id: 1,
      title: "Pronomes Pessoais",
      description: "I, You, He, She, It, We, They",
      href: "/module/estruturas/pronomes",
    },
    {
      id: 2,
      title: 'Verb "To Be"',
      description: "Am, Is, Are - Afirmativa, Negativa e Interrogativa",
      href: "/module/estruturas/to-be",
    },
    {
      id: 3,
      title: "Presente Simples",
      description: "Simple Present - Verbos regulares e irregulares",
      href: "/module/estruturas/presente-simples",
    },
    {
      id: 4,
      title: "Presente Contínuo",
      description: "Present Continuous - Ações em progresso",
      href: "/module/estruturas/presente-continuo",
    },
    {
      id: 5,
      title: "Passado Simples",
      description: "Simple Past - Ações concluídas no passado",
      href: "/module/estruturas/passado-simples",
    },
    {
      id: 6,
      title: "Futuro com Will",
      description: "Future Simple - Previsões e decisões",
      href: "/module/estruturas/futuro-will",
    },
    {
      id: 7,
      title: "Present Perfect",
      description: "Ações que começaram no passado e continuam",
      href: "/module/estruturas/present-perfect",
    },
    {
      id: 8,
      title: "Past Perfect",
      description: "Ações antes de outras no passado",
      href: "/module/estruturas/past-perfect",
    },
    {
      id: 9,
      title: "Present Perfect Continuous",
      description: "Ações contínuas do passado até agora",
      href: "/module/estruturas/present-perfect-continuous",
    },
    {
      id: 10,
      title: "Conditionals (Type 1, 2, 3)",
      description: "Orações condicionais - If clauses",
      href: "/module/estruturas/conditionals",
    },
    {
      id: 11,
      title: "Passive Voice",
      description: "Voz passiva - Foco na ação, não no agente",
      href: "/module/estruturas/passive-voice",
    },
    {
      id: 12,
      title: "Imperativo",
      description: "Comandos e instruções",
      href: "/module/estruturas/imperativo",
    },
  ]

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
            <span className="text-foreground">Estruturas Essenciais</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-2">Estruturas Essenciais</h1>
            <p className="text-lg text-muted-foreground">Pronomes, verbos fundamentais e tempos verbais do inglês</p>
          </div>
        </div>

        {/* Introduction */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Sobre Este Módulo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Neste módulo, você aprenderá as estruturas gramaticais fundamentais do inglês, incluindo:
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>
                  <strong>Inglês 1:</strong> Presente Simples, Presente Contínuo, Imperativo, Passado Simples, Futuro
                  com "Will"
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>
                  <strong>Inglês 2:</strong> Present Perfect, Past Perfect, Conditionals (Type 3), Present Perfect
                  Continuous, Passive Voice
                </span>
              </li>
            </ul>
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm font-medium mb-2">💡 Dica de Estudo:</p>
              <p className="text-sm text-muted-foreground">
                Estude cada tópico em ordem. Complete os exercícios antes de avançar para garantir que você dominou o
                conteúdo!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Topics Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Tópicos do Módulo</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {topics.map((topic) => (
              <Card key={topic.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">{topic.id}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{topic.title}</CardTitle>
                  <CardDescription>{topic.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href={topic.href}>
                      Estudar Tópico
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
