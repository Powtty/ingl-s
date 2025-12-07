"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  BookOpen,
  Home,
  LayoutDashboard,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Target,
  FileText,
  Award,
  Menu,
  X,
} from "lucide-react"

const modules = [
  {
    id: "fundamentos",
    title: "Fundamentos Básicos",
    icon: BookOpen,
    items: [
      { title: "Alfabeto e Pronúncia", href: "/module/alfabeto" },
      { title: "Números", href: "/module/numeros" },
    ],
  },
  {
    id: "estruturas",
    title: "Estruturas Essenciais",
    icon: GraduationCap,
    items: [
      { title: "Pronomes Pessoais", href: "/module/estruturas/pronomes" },
      { title: 'Verb "To Be"', href: "/module/estruturas/to-be" },
      { title: "Presente Simples", href: "/module/estruturas/presente-simples" },
      { title: "Presente Contínuo", href: "/module/estruturas/presente-continuo" },
      { title: "Passado Simples", href: "/module/estruturas/passado-simples" },
      { title: "Futuro com Will", href: "/module/estruturas/futuro-will" },
      { title: "Present Perfect", href: "/module/estruturas/present-perfect" },
      { title: "Past Perfect", href: "/module/estruturas/past-perfect" },
      { title: "Present Perfect Continuous", href: "/module/estruturas/present-perfect-continuous" },
      { title: "Conditionals", href: "/module/estruturas/conditionals" },
      { title: "Passive Voice", href: "/module/estruturas/passive-voice" },
      { title: "Imperativo", href: "/module/estruturas/imperativo" },
    ],
  },
  {
    id: "vocabulario",
    title: "Vocabulário Temático",
    icon: Target,
    items: [
      { title: "Família e Relacionamentos", href: "/module/vocabulario/familia" },
      { title: "Casa e Objetos", href: "/module/vocabulario/casa" },
      { title: "Corpo Humano", href: "/module/vocabulario/corpo" },
      { title: "Roupas e Aparência", href: "/module/vocabulario/roupas" },
      { title: "Alimentação", href: "/module/vocabulario/alimentacao" },
    ],
  },
  {
    id: "gramatica",
    title: "Gramática para ENEM",
    icon: FileText,
    items: [
      { title: "Artigos", href: "/module/gramatica/artigos" },
      { title: "Adjetivos", href: "/module/gramatica/adjetivos" },
      { title: "Preposições", href: "/module/gramatica/preposicoes" },
      { title: "Pronomes Objeto", href: "/module/gramatica/pronomes-objeto" },
    ],
  },
  {
    id: "leitura",
    title: "Compreensão de Texto",
    icon: FileText,
    items: [
      { title: "Técnicas de Leitura", href: "/module/leitura/tecnicas" },
      { title: "Anúncios e Avisos", href: "/module/leitura/anuncios" },
      { title: "Artigos e Notícias", href: "/module/leitura/artigos" },
    ],
  },
  {
    id: "enem",
    title: "Preparação ENEM",
    icon: Award,
    items: [
      { title: "Formato da Prova", href: "/module/enem/formato" },
      { title: "Estratégias", href: "/module/enem/estrategias" },
      { title: "Simulados", href: "/module/enem/simulados" },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const [openModules, setOpenModules] = useState<string[]>(["estruturas"])
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleModule = (moduleId: string) => {
    setOpenModules((prev) => (prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]))
  }

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b">
        <Link href="/" className="flex items-center gap-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-xl font-bold">Inglês ENEM</h1>
            <p className="text-xs text-muted-foreground">Do zero à aprovação</p>
          </div>
        </Link>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-2">
          <Link href="/">
            <Button variant={pathname === "/" ? "secondary" : "ghost"} className="w-full justify-start">
              <Home className="mr-2 h-4 w-4" />
              Início
            </Button>
          </Link>

          <Link href="/dashboard">
            <Button variant={pathname === "/dashboard" ? "secondary" : "ghost"} className="w-full justify-start">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Meu Progresso
            </Button>
          </Link>

          <div className="pt-4 pb-2">
            <h2 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Módulos</h2>
          </div>

          {modules.map((module) => {
            const Icon = module.icon
            const isOpen = openModules.includes(module.id)

            return (
              <div key={module.id} className="space-y-1">
                <Button variant="ghost" className="w-full justify-between" onClick={() => toggleModule(module.id)}>
                  <span className="flex items-center">
                    <Icon className="mr-2 h-4 w-4" />
                    {module.title}
                  </span>
                  {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </Button>

                {isOpen && (
                  <div className="ml-6 space-y-1">
                    {module.items.map((item) => (
                      <Link key={item.href} href={item.href}>
                        <Button
                          variant={pathname === item.href ? "secondary" : "ghost"}
                          className="w-full justify-start text-sm"
                          size="sm"
                        >
                          {item.title}
                        </Button>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </ScrollArea>
    </>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 border-r bg-background flex-col fixed left-0 top-0 bottom-0 z-40">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed left-0 top-0 bottom-0 w-64 border-r bg-background flex flex-col z-50 md:hidden">
            <SidebarContent />
          </aside>
        </>
      )}
    </>
  )
}
