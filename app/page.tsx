import Link from "next/link"
import { BookOpen, TrendingUp, Target, Award, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export default function HomePage() {
  const stats = [
    { label: "Módulos", value: "14", icon: BookOpen },
    { label: "Exercícios", value: "200+", icon: Target },
    { label: "Tópicos", value: "60+", icon: TrendingUp },
    { label: "Simulados", value: "10+", icon: Award },
  ]

  const modules = [
    {
      id: 1,
      title: "Fundamentos Básicos",
      description: "Alfabeto, números e pronúncia",
      progress: 0,
      topics: 2,
      href: "/module/alfabeto",
    },
    {
      id: 2,
      title: "Estruturas Essenciais",
      description: "Pronomes, verbos to be/have, tempos verbais",
      progress: 0,
      topics: 4,
      href: "/module/estruturas",
    },
    {
      id: 3,
      title: "Vocabulário Temático",
      description: "15 categorias de vocabulário essencial",
      progress: 0,
      topics: 15,
      href: "/module/vocabulario",
    },
    {
      id: 4,
      title: "Gramática para ENEM",
      description: "Artigos, preposições, condicionais e mais",
      progress: 0,
      topics: 10,
      href: "/module/gramatica",
    },
    {
      id: 5,
      title: "Compreensão de Texto",
      description: "Técnicas de leitura e interpretação",
      progress: 0,
      topics: 7,
      href: "/module/leitura",
    },
    {
      id: 6,
      title: "Preparação ENEM",
      description: "Simulados e questões comentadas",
      progress: 0,
      topics: 5,
      href: "/module/enem",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-background py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-balance">
              Aprenda Inglês para o <span className="text-primary">ENEM</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              Plataforma completa e interativa para dominar o inglês do zero até o nível ENEM. Conteúdo didático,
              exercícios práticos e técnicas comprovadas de memorização.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg" className="text-lg">
                <Link href="/module/alfabeto">
                  Começar do Zero
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg bg-transparent">
                <Link href="/dashboard">Ver Meu Progresso</Link>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.label}>
                  <CardContent className="pt-6 text-center">
                    <Icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="text-3xl font-bold">{stat.value}</div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Módulos de Estudo</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Conteúdo progressivo organizado em 6 módulos principais, do básico ao avançado
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => (
              <Card key={module.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">{module.id}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{module.topics} tópicos</span>
                  </div>
                  <CardTitle className="text-xl">{module.title}</CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progresso</span>
                      <span className="font-medium">{module.progress}%</span>
                    </div>
                    <Progress value={module.progress} />
                  </div>
                  <Button asChild className="w-full">
                    <Link href={module.href}>
                      Começar Módulo
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Por Que Estudar Aqui?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <BookOpen className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Conteúdo Progressivo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Do alfabeto aos tópicos avançados do ENEM. Aprenda no seu ritmo com explicações claras e didáticas.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Target className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Exercícios Interativos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Mais de 200 exercícios práticos com feedback imediato e explicações detalhadas.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Award className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Preparação ENEM</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Simulados completos, questões comentadas e estratégias específicas para a prova.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold">Pronto para Começar?</h2>
          <p className="text-xl opacity-90">
            Inicie sua jornada de aprendizado agora e conquiste a fluência em inglês para o ENEM
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg">
            <Link href="/module/alfabeto">
              Começar Agora
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
