"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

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

interface ProblemFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (problem: Omit<Problem, "id" | "createdAt">) => void
  initialProblem?: Problem | null
}

export function ProblemForm({ open, onOpenChange, onSubmit, initialProblem }: ProblemFormProps) {
  const [title, setTitle] = useState("")
  const [number, setNumber] = useState("")
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium")
  const [pattern, setPattern] = useState("")
  const [status, setStatus] = useState<"Solved" | "Attempted" | "Not Started">("Not Started")
  const [notes, setNotes] = useState("")
  const [url, setUrl] = useState("")

  useEffect(() => {
    if (initialProblem) {
      setTitle(initialProblem.title)
      setNumber(initialProblem.number.toString())
      setDifficulty(initialProblem.difficulty)
      setPattern(initialProblem.pattern)
      setStatus(initialProblem.status)
      setNotes(initialProblem.notes)
      setUrl(initialProblem.url || "")
    } else {
      resetForm()
    }
  }, [initialProblem, open])

  const resetForm = () => {
    setTitle("")
    setNumber("")
    setDifficulty("Medium")
    setPattern("")
    setStatus("Not Started")
    setNotes("")
    setUrl("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !number || !pattern) {
      alert("Please fill in all required fields")
      return
    }
    onSubmit({
      title,
      number: Number.parseInt(number),
      difficulty,
      pattern,
      status,
      notes,
      url: url || undefined,
    })
    resetForm()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card border border-border">
        <DialogHeader>
          <DialogTitle>{initialProblem ? "Edit Problem" : "Add New Problem"}</DialogTitle>
          <DialogDescription>
            {initialProblem ? "Update your problem details" : "Add a new LeetCode problem to track"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="number">Problem Number *</Label>
              <Input
                id="number"
                type="number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                placeholder="e.g., 1"
                className="bg-input text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="difficulty">Difficulty *</Label>
              <Select value={difficulty} onValueChange={(value: any) => setDifficulty(value)}>
                <SelectTrigger className="bg-input text-foreground border border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border border-border">
                  <SelectItem value="Easy">Easy</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Two Sum"
              className="bg-input text-foreground"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pattern">Pattern/Topic *</Label>
              <Input
                id="pattern"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                placeholder="e.g., Hash Map, BFS"
                className="bg-input text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={(value: any) => setStatus(value)}>
                <SelectTrigger className="bg-input text-foreground border border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border border-border">
                  <SelectItem value="Not Started">Not Started</SelectItem>
                  <SelectItem value="Attempted">Attempted</SelectItem>
                  <SelectItem value="Solved">Solved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="url">LeetCode URL (optional)</Label>
            <Input
              id="url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://leetcode.com/problems/..."
              className="bg-input text-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Approach, time/space complexity, lessons learned..."
              className="bg-input text-foreground min-h-24"
            />
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border border-border"
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              {initialProblem ? "Update Problem" : "Add Problem"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
