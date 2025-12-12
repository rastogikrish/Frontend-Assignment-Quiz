import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const questions = [
  { q: '1. What sound does a cat make?', options: ['Bhau-Bhau','Meow-Meow','Oink-Oink'], correct: 1 },
  { q: '2. What would you probably find in your fridge?', options: ['Shoes','Ice Cream','Books'], correct: 1 },
  { q: '3. What color are bananas?', options: ['Blue','Yellow','Red'], correct: 1 },
  { q: '4. How many stars are in the sky?', options: ['Two','Infinite','One Hundred'], correct: 1 },
]

export default function Quiz() {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1))
  const [showResult, setShowResult] = useState(false)

  const select = (i:number) => {
    const copy = [...answers]
    copy[index] = i
    setAnswers(copy)
  }

  const next = () => {
    if (index < questions.length - 1) setIndex(index+1)
    else setShowResult(true)
  }
  const prev = () => { if (index>0) setIndex(index-1) }
  const restart = () => { setAnswers(Array(questions.length).fill(-1)); setIndex(0); setShowResult(false) }

  if (showResult) {
    const score = Math.round((answers.filter((a,i)=>a===questions[i].correct).length / questions.length) * 100)
    return (
      <div className="text-center py-16">
        <div className="inline-block px-6 py-2 bg-white rounded-full shadow">Keep Learning!</div>
        <h2 className="font-serif text-4xl mt-6 text-[#0f4f57]">Your Final score is</h2>
        <div className="font-serif text-[140px] leading-none mt-6 text-[#0f5560]">{score}<span className="text-4xl align-super">%</span></div>
        <button onClick={restart} className="mt-10 px-8 py-3 rounded-lg bg-gradient-to-br from-[#d9f0f7] to-[#cdeff6] shadow">Start Again</button>
      </div>
    )
  }

  const progress = answers.map((a,i)=> a>=0 ? 1 : 0)
  const filled = progress.reduce((s,n)=>s+n, 0 as number)

  return (
    <div>
      <header className="text-center mb-6 sm:mb-8">
        <h1 className="font-serif text-3xl sm:text-5xl md:text-[72px] text-[#0f4f57] leading-tight">Test Your Knowledge</h1>
        <div className="inline-block mt-2 sm:mt-4 bg-white px-3 sm:px-4 py-1 sm:py-2 rounded-full shadow-sm text-xs sm:text-sm">Answer all questions to see your results</div>
      </header>

      <div className="max-w-sm sm:max-w-2xl md:max-w-[820px] mx-auto">
        <div className="flex items-center gap-2 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
          {questions.map((_,i)=> (
            <div key={i} className="w-full">
              <div className="h-1 sm:h-2 bg-[rgba(0,0,0,0.06)] rounded">
                <div style={{ width: `${answers[i] >= 0 ? '100%' : '0%'}` }} className={`h-1 sm:h-2 rounded bg-gradient-to-r from-[#173b3d] to-[#173b3d] transition-all duration-500 ease-in-out`}></div>
              </div>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={index} initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-8}} transition={{duration:0.36}} className="bg-[#f7ffff] rounded-lg border-2 border-[#d8f0f5] p-3 sm:p-4 md:p-6 mb-4 sm:mb-6 shadow-inner">
            <div className="bg-gradient-to-r from-[#d9f5fb] to-[#e8f8fb] rounded-md p-3 sm:p-4 md:p-6 border border-[#cfeef6]">
              <h3 className="text-center font-semibold text-sm sm:text-base md:text-lg text-[#0f3940]">{questions[index].q}</h3>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="space-y-2 sm:space-y-3 md:space-y-4 mb-6 sm:mb-8 border border-[#d8f0f5] rounded-lg p-3 sm:p-4 bg-white">
          {questions[index].options.map((opt, i)=> {
            const active = answers[index] === i
            return (
              <motion.button
                key={i}
                onClick={()=>select(i)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full text-center py-3 sm:py-4 md:py-6 rounded-lg border text-sm sm:text-base transition-shadow duration-200 ${active ? 'bg-gradient-to-r from-[#d9f5fb] to-[#e6f8fb] shadow-md' : 'bg-white hover:shadow-sm'} border-[#d6eef5] font-medium focus:outline-none focus-visible:ring-4 focus-visible:ring-[#cfeef6]`}
              >
                {opt}
              </motion.button>
            )
          })}
        </div>

        <div className="flex justify-end gap-2 sm:gap-3">
          <button onClick={prev} aria-label="Previous" className="w-10 h-10 sm:w-12 sm:h-12 text-sm sm:text-base rounded-lg bg-gradient-to-br from-[#e6f8fb] to-[#dff4fb] hover:scale-105 transform transition-transform duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#d6eef5]">←</button>
          <button onClick={next} aria-label="Next" className="w-10 h-10 sm:w-12 sm:h-12 text-sm sm:text-base rounded-lg bg-gradient-to-br from-[#d6f0f8] to-[#cfeaf6] hover:scale-105 transform transition-transform duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#d6eef5]">→</button>
        </div>

        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          {index === 0 && (
            <motion.div initial={{opacity:0, x:-50}} animate={{opacity:1, x:0}} transition={{duration:0.5, delay:0.2}} className="flex items-center gap-2 sm:gap-4 px-3 sm:px-6 py-3 sm:py-4 rounded-2xl">
              <motion.img src="/assets/paw.svg" alt="Paw" className="w-16 sm:w-20 md:w-[100px] h-16 sm:h-20 md:h-[100px]" animate={{rotate: [0, -5, 5, 0]}} transition={{duration:2, repeat:Infinity}} />
              <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.5, delay:0.4}} className="text-[#0f5560] font-serif text-lg sm:text-xl md:text-2xl">Best of luck</motion.div>
            </motion.div>
          )}
          <div className="text-xs sm:text-sm text-[#0f5560]">Progress: {filled}/{questions.length}</div>
        </div>
      </div>

    </div>
  )
}
