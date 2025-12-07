import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Trophy, Target, Clock, TrendingUp, CheckCircle2 } from "lucide-react"

export default function DashboardPage() {
  const stats = [
    { label: "Horas de Estudo", value: "0h", icon: Clock, change: "+0%" },
    { label: "Exercícios Completos", value: "0", icon: Target, change: "+0%" },
    { label: "Taxa de Acerto", value: "0%", icon: TrendingUp, change: "+0%" },
    { label: "Conquistas", value: "0", icon: Trophy, change: "+0" },
  ]

  const recentActivity = [
    { module: "Fundamentos Básicos", topic: "Alfabeto e Pronúncia", progress: 0, status: "not-started" },
    { module: "Estruturas Essenciais", topic: "Pronomes Pessoais", progress: 0, status: "not-started" },
    { module: "Vocabulário Temático", topic: "Família e Relacionamentos", progress: 0, status: "not-started" },
  ]

  const achievements = [
    { name: "Primeiro Passo", description: "Complete seu primeiro exercício", unlocked: false },
    { name: "Estudante Dedicado", description: "Estude 7 dias seguidos", unlocked: false },
    { name: "Mestre da Gramática", description: "Complete o módulo de gramática", unlocked: false },
    { name: "Pronto para o ENEM", description: "Complete todos os simulados", unlocked: false },
  ]

  return (
    <div className="min-h-screen p-6 bg-muted/30">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Meu Progresso</h1>
          <p className="text-muted-foreground text-lg">Acompanhe sua jornada de aprendizado e conquistas</p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.change} esta semana</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Atividade Recente
            </CardTitle>
            <CardDescription>Continue de onde parou</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  <div className="space-y-1 flex-1">
                    <p className="font-medium">{activity.topic}</p>
                    <p className="text-sm text-muted-foreground">{activity.module}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32">
                      <Progress value={activity.progress} />
                    </div>
                    <Badge variant={activity.status === "not-started" ? "secondary" : "default"}>
                      {activity.status === "not-started" ? "Não Iniciado" : "Em Progresso"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Conquistas
            </CardTitle>
            <CardDescription>Desbloqueie conquistas ao completar desafios</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${
                    achievement.unlocked ? "bg-primary/5 border-primary" : "bg-muted/50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        achievement.unlocked ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      {achievement.unlocked ? <CheckCircle2 className="h-5 w-5" /> : <Trophy className="h-5 w-5" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{achievement.name}</p>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
