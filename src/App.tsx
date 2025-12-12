import React from 'react'
import Quiz from './components/Quiz'

export default function App() {
  return (
    <div className="min-h-screen bg-soft-glow bg-gradient-to-br from-[#cfeef6] via-[#e6f7fb] to-[#eaf9fb] flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-sm sm:max-w-2xl md:max-w-4xl bg-[#f2fbfb] rounded-2xl sm:rounded-3xl md:rounded-[32px] shadow-[inset_0_0_0_16px_rgba(255,255,255,0.45),0_24px_40px_rgba(13,100,120,0.08)] border border-transparent p-4 sm:p-6 md:p-10">
        <Quiz />
      </div>
    </div>
  )
}
