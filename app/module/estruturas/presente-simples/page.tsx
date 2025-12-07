import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronRight, BookOpen, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function PresenteSimplesPage() {
  return (
    <div className="min-h-screen p-6 bg-muted/30">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Início
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/module/estruturas" className="hover:text-foreground">
              Estruturas Essenciais
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Presente Simples</span>
          </div>
          <div>
            <Badge className="mb-3">Inglês 1</Badge>
            <h1 className="text-4xl font-bold mb-2">Presente Simples</h1>
            <p className="text-lg text-muted-foreground">Simple Present - Ações habituais e verdades universais</p>
          </div>
        </div>

        {/* Introduction */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />O Que É o Presente Simples?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              O <strong>Simple Present (Presente Simples)</strong> é usado para expressar:
            </p>
            <ul className="space-y-2 text-muted-foreground ml-4">
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>
                  <strong>Hábitos e rotinas:</strong> "I study English every day" (Eu estudo inglês todo dia)
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>
                  <strong>Verdades universais:</strong> "The sun rises in the east" (O sol nasce no leste)
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>
                  <strong>Fatos permanentes:</strong> "She lives in Brazil" (Ela mora no Brasil)
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Formation */}
        <Card>
          <CardHeader>
            <CardTitle>Formação do Presente Simples</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-3">Afirmativa</h3>
                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <p className="font-mono text-sm">Sujeito + Verbo (+ s/es para he/she/it)</p>
                  <div className="space-y-1 text-sm text-muted-foreground mt-3">
                    <p>
                      • I <strong>work</strong> every day (Eu trabalho todo dia)
                    </p>
                    <p>
                      • She <strong>works</strong> at home (Ela trabalha em casa)
                    </p>
                    <p>
                      • They <strong>play</strong> soccer (Eles jogam futebol)
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Negativa</h3>
                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <p className="font-mono text-sm">Sujeito + do/does + not + Verbo</p>
                  <div className="space-y-1 text-sm text-muted-foreground mt-3">
                    <p>
                      • I <strong>do not (don't) work</strong> on Sundays (Eu não trabalho aos domingos)
                    </p>
                    <p>
                      • She <strong>does not (doesn't) work</strong> at night (Ela não trabalha à noite)
                    </p>
                    <p>
                      • They <strong>don't play</strong> tennis (Eles não jogam tênis)
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Interrogativa</h3>
                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <p className="font-mono text-sm">Do/Does + Sujeito + Verbo?</p>
                  <div className="space-y-1 text-sm text-muted-foreground mt-3">
                    <p>
                      • <strong>Do</strong> you <strong>work</strong> here? (Você trabalha aqui?)
                    </p>
                    <p>
                      • <strong>Does</strong> she <strong>work</strong> on weekends? (Ela trabalha nos fins de semana?)
                    </p>
                    <p>
                      • <strong>Do</strong> they <strong>play</strong> basketball? (Eles jogam basquete?)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 5 Steps Rule */}
        <Card>
          <CardHeader>
            <CardTitle>5 Passos dos Verbos Regulares (Pedro Assaad)</CardTitle>
            <CardDescription>Regras para adicionar S/ES na terceira pessoa</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="p-4 bg-primary/5 rounded-lg border-l-4 border-primary">
                <p className="font-semibold mb-2">Passo 1: Verbos terminados em X, SH, CH, O, S</p>
                <p className="text-sm text-muted-foreground mb-2">
                  Adicionar <strong>ES</strong>
                </p>
                <p className="text-sm font-mono">
                  • watch → watch<strong>es</strong>, go → go<strong>es</strong>, fix → fix<strong>es</strong>
                </p>
              </div>

              <div className="p-4 bg-primary/5 rounded-lg border-l-4 border-primary">
                <p className="font-semibold mb-2">Passo 2: Verbos terminados em consoante + Y</p>
                <p className="text-sm text-muted-foreground mb-2">
                  Substituir Y por <strong>IES</strong>
                </p>
                <p className="text-sm font-mono">
                  • study → stud<strong>ies</strong>, cry → cr<strong>ies</strong>, fly → fl<strong>ies</strong>
                </p>
              </div>

              <div className="p-4 bg-primary/5 rounded-lg border-l-4 border-primary">
                <p className="font-semibold mb-2">Passo 3: Verbos terminados em vogal + Y</p>
                <p className="text-sm text-muted-foreground mb-2">
                  Adicionar <strong>S</strong>
                </p>
                <p className="text-sm font-mono">
                  • play → play<strong>s</strong>, say → say<strong>s</strong>, enjoy → enjoy<strong>s</strong>
                </p>
              </div>

              <div className="p-4 bg-primary/5 rounded-lg border-l-4 border-primary">
                <p className="font-semibold mb-2">Passo 4: Outros verbos</p>
                <p className="text-sm text-muted-foreground mb-2">
                  Adicionar <strong>S</strong>
                </p>
                <p className="text-sm font-mono">
                  • work → work<strong>s</strong>, eat → eat<strong>s</strong>, run → run<strong>s</strong>
                </p>
              </div>

              <div className="p-4 bg-primary/5 rounded-lg border-l-4 border-primary">
                <p className="font-semibold mb-2">Passo 5: Caso especial - Have</p>
                <p className="text-sm text-muted-foreground mb-2">
                  <strong>Have</strong> vira <strong>Has</strong>
                </p>
                <p className="text-sm font-mono">
                  • I have → She <strong>has</strong>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Common Mistakes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Erros Comuns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-red-50 dark:bg-red-950 rounded-lg border border-red-200 dark:border-red-800">
                <p className="font-semibold text-sm mb-2">❌ Erro: Adicionar S em todas as pessoas</p>
                <p className="text-sm text-muted-foreground mb-2">
                  <del>I works every day</del>
                </p>
                <p className="font-semibold text-sm text-green-600 dark:text-green-400">✓ Correto:</p>
                <p className="text-sm">I work every day / She works every day</p>
              </div>

              <div className="p-4 bg-red-50 dark:bg-red-950 rounded-lg border border-red-200 dark:border-red-800">
                <p className="font-semibold text-sm mb-2">❌ Erro: Usar verbo com S na negativa/interrogativa</p>
                <p className="text-sm text-muted-foreground mb-2">
                  <del>Does she works?</del>
                </p>
                <p className="font-semibold text-sm text-green-600 dark:text-green-400">✓ Correto:</p>
                <p className="text-sm">Does she work?</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Time Expressions */}
        <Card>
          <CardHeader>
            <CardTitle>Expressões de Tempo Comuns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="p-3 bg-muted rounded-lg">
                <p className="font-mono text-sm">• every day (todo dia)</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="font-mono text-sm">• always (sempre)</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="font-mono text-sm">• usually (geralmente)</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="font-mono text-sm">• often (frequentemente)</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="font-mono text-sm">• sometimes (às vezes)</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="font-mono text-sm">• never (nunca)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button variant="outline" asChild>
            <Link href="/module/estruturas">
              <ChevronRight className="mr-2 h-4 w-4 rotate-180" />
              Voltar aos Tópicos
            </Link>
          </Button>
          <Button asChild>
            <Link href="/module/estruturas/presente-continuo">
              Próximo: Presente Contínuo
              <ChevronRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
