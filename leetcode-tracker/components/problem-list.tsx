"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, ExternalLink } from "lucide-react"

interface Problem {
  id: string
  title: string
  number: number
  difficulty: "Easy" | "Medium" | "Hard"
  pattern: string
  status: "Solved" | "Attempted" | "Not Started"
  notes: string
  url?: string
  createdAt: Date
}

interface ProblemListProps {
  problems: Problem[]
  onEdit: (problem: Problem) => void
  onDelete: (id: string) => void
}

const difficultyColors = {
  Easy: "bg-green-500/20 text-green-400 border-green-500/30",
  Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Hard: "bg-red-500/20 text-red-400 border-red-500/30",
}

const statusColors = {
  Solved: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Attempted: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  "Not Started": "bg-gray-500/20 text-gray-400 border-gray-500/30",
}

export function ProblemList({ problems, onEdit, onDelete }: ProblemListProps) {
  return (
    <div className="space-y-3">
      {problems.map((problem) => (
        <Card key={problem.id} className="p-4 border border-border hover:border-primary/50 transition-colors">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono text-muted-foreground">#{problem.number}</span>
                <h3 className="font-semibold text-foreground truncate">{problem.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="outline" className={`border ${difficultyColors[problem.difficulty]}`}>
                  {problem.difficulty}
                </Badge>
                <Badge variant="outline" className={`border ${statusColors[problem.status]}`}>
                  {problem.status}
                </Badge>
                <Badge variant="outline" className="bg-secondary/20 text-secondary border-secondary/30">
                  {problem.pattern}
                </Badge>
              </div>
              {problem.notes && <p className="text-sm text-muted-foreground line-clamp-2">{problem.notes}</p>}
            </div>

            <div className="flex gap-2 flex-shrink-0">
              {problem.url && (
                <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
                  <a href={problem.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(problem)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(problem.id)}
                className="text-destructive hover:text-destructive/90"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
