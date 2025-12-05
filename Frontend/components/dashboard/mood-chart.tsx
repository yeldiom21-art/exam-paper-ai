"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const moodData = [
  { date: "Mon", mood: 6, energy: 7 },
  { date: "Tue", mood: 7, energy: 6 },
  { date: "Wed", mood: 5, energy: 5 },
  { date: "Thu", mood: 8, energy: 8 },
  { date: "Fri", mood: 8, energy: 9 },
  { date: "Sat", mood: 9, energy: 8 },
  { date: "Sun", mood: 8, energy: 7 },
]

export default function MoodChart() {
  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle className="text-white">Weekly Mood Trend</CardTitle>
        <CardDescription className="text-slate-400">Track your mood and energy levels</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={moodData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #475569",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Area
                type="monotone"
                dataKey="mood"
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#colorMood)"
                name="Mood"
              />
              <Area
                type="monotone"
                dataKey="energy"
                stroke="#06b6d4"
                fillOpacity={1}
                fill="url(#colorEnergy)"
                name="Energy"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
