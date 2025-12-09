"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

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

interface StatsSectionProps {
  problems: Problem[]
}

export function StatsSection({ problems }: StatsSectionProps) {
  const stats = {
    total: problems.length,
    solved: problems.filter((p) => p.status === "Solved").length,
    attempted: problems.filter((p) => p.status === "Attempted").length,
    notStarted: problems.filter((p) => p.status === "Not Started").length,
    easy: problems.filter((p) => p.difficulty === "Easy").length,
    medium: problems.filter((p) => p.difficulty === "Medium").length,
    hard: problems.filter((p) => p.difficulty === "Hard").length,
  }

  const difficultyData = [
    { name: "Easy", value: stats.easy, fill: "#22c55e" },
    { name: "Medium", value: stats.medium, fill: "#eab308" },
    { name: "Hard", value: stats.hard, fill: "#ef4444" },
  ]

  const statusData = [
    { name: "Solved", value: stats.solved, fill: "#3b82f6" },
    { name: "Attempted", value: stats.attempted, fill: "#a855f7" },
    { name: "Not Started", value: stats.notStarted, fill: "#6b7280" },
  ]

  return (
    <div className="space-y-6">
      {/* Key Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-6 border border-border">
          <p className="text-sm font-medium text-muted-foreground mb-2">Total Problems</p>
          <p className="text-3xl font-bold text-foreground">{stats.total}</p>
        </Card>
        <Card className="p-6 border border-border">
          <p className="text-sm font-medium text-muted-foreground mb-2">Solved</p>
          <p className="text-3xl font-bold text-green-400">{stats.solved}</p>
        </Card>
        <Card className="p-6 border border-border">
          <p className="text-sm font-medium text-muted-foreground mb-2">Attempted</p>
          <p className="text-3xl font-bold text-purple-400">{stats.attempted}</p>
        </Card>
        <Card className="p-6 border border-border">
          <p className="text-sm font-medium text-muted-foreground mb-2">Solve Rate</p>
          <p className="text-3xl font-bold text-blue-400">
            {stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0}%
          </p>
        </Card>
      </div>

      {/* Charts */}
      {problems.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Difficulty Distribution */}
          <Card className="p-6 border border-border">
            <h3 className="font-semibold text-foreground mb-4">Difficulty Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={difficultyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                <Bar dataKey="value" fill="#8884d8">
                  {difficultyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Status Distribution */}
          <Card className="p-6 border border-border">
            <h3 className="font-semibold text-foreground mb-4">Status Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}
    </div>
  )
}
