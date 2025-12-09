"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ProblemForm } from "@/components/problem-form"
import { ProblemList } from "@/components/problem-list"
import { StatsSection } from "@/components/stats-section"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus } from "lucide-react"

type Difficulty = "Easy" | "Medium" | "Hard"

interface Problem {
  id: string
  title: string
  number: number
  difficulty: Difficulty
  pattern: string
  status: "Solved" | "Attempted" | "Not Started"
  notes: string
  url?: string
  createdAt: Date
}

export default function Home() {
  const [problems, setProblems] = useState<Problem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  const patterns = useMemo(() => {
    return Array.from(new Set(problems.map((p) => p.pattern))).sort()
  }, [problems])

  const filteredProblems = useMemo(() => {
    return problems.filter((problem) => {
      const matchesSearch =
        problem.title.toLowerCase().includes(searchTerm.toLowerCase()) || problem.number.toString().includes(searchTerm)
      const matchesPattern = !selectedPattern || problem.pattern === selectedPattern
      return matchesSearch && matchesPattern
    })
  }, [problems, searchTerm, selectedPattern])

  const handleAddProblem = (newProblem: Omit<Problem, "id" | "createdAt">) => {
    if (editingId) {
      setProblems(
        problems.map((p) => (p.id === editingId ? { ...newProblem, id: editingId, createdAt: p.createdAt } : p)),
      )
      setEditingId(null)
    } else {
      setProblems([
        ...problems,
        {
          ...newProblem,
          id: Date.now().toString(),
          createdAt: new Date(),
        },
      ])
    }
    setShowForm(false)
  }

  const handleDeleteProblem = (id: string) => {
    setProblems(problems.filter((p) => p.id !== id))
  }

  const handleEditProblem = (problem: Problem) => {
    setEditingId(problem.id)
    setShowForm(true)
  }

  const editingProblem = editingId ? problems.find((p) => p.id === editingId) : null

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">LeetCode Tracker</h1>
              <p className="text-sm text-muted-foreground">Track your problem-solving journey</p>
            </div>
            <Button
              onClick={() => {
                setEditingId(null)
                setShowForm(true)
              }}
              className="gap-2 bg-primary hover:bg-primary/90"
            >
              <Plus className="w-4 h-4" />
              Add Problem
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats */}
        <StatsSection problems={problems} />

        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by title or problem number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-card text-foreground"
            />
          </div>

          {/* Pattern Filter */}
          {patterns.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedPattern === null ? "default" : "outline"}
                onClick={() => setSelectedPattern(null)}
                size="sm"
                className={selectedPattern === null ? "bg-primary" : ""}
              >
                All Patterns
              </Button>
              {patterns.map((pattern) => (
                <Button
                  key={pattern}
                  variant={selectedPattern === pattern ? "default" : "outline"}
                  onClick={() => setSelectedPattern(pattern)}
                  size="sm"
                  className={selectedPattern === pattern ? "bg-primary" : ""}
                >
                  {pattern}
                </Button>
              ))}
            </div>
          )}
        </div>

        {/* Tabs for View Modes */}
        <Tabs defaultValue="problems" className="space-y-4">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="problems">Problems</TabsTrigger>
            <TabsTrigger value="patterns">By Pattern</TabsTrigger>
          </TabsList>

          <TabsContent value="problems" className="space-y-4">
            {filteredProblems.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No problems found. Start by adding one!</p>
              </Card>
            ) : (
              <ProblemList problems={filteredProblems} onEdit={handleEditProblem} onDelete={handleDeleteProblem} />
            )}
          </TabsContent>

          <TabsContent value="patterns" className="space-y-4">
            {patterns.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No patterns yet. Add problems to organize by pattern.</p>
              </Card>
            ) : (
              <div className="space-y-6">
                {patterns.map((pattern) => {
                  const patternProblems = problems.filter((p) => p.pattern === pattern)
                  return (
                    <Card key={pattern} className="p-6 border border-border">
                      <div className="mb-4">
                        <h3 className="text-xl font-semibold mb-2">{pattern}</h3>
                        <p className="text-sm text-muted-foreground">{patternProblems.length} problems</p>
                      </div>
                      <ProblemList
                        problems={patternProblems}
                        onEdit={handleEditProblem}
                        onDelete={handleDeleteProblem}
                      />
                    </Card>
                  )
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Problem Form Modal */}
      <ProblemForm
        open={showForm}
        onOpenChange={setShowForm}
        onSubmit={handleAddProblem}
        initialProblem={editingProblem}
      />
    </div>
  )
}
