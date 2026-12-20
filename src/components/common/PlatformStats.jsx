
import { useEffect, useRef, useState } from 'react'

const stats = [
  {
    value: 12500,
    label: 'طالب في مجتمعنا',
    english: 'LEARNERS COMMUNITY',
  },
  {
    value: 8,
    label: 'سنوات من التميّز',
    english: 'YEARS OF EXCELLENCE',
  },
  {
    value: null,
    label: 'فرص لا نهائية',
    english: 'ENDLESS POSSIBILITIES',
  },
  {
    value: 4,
    label: 'مجالات متنوعة',
    english: 'LEARNING FIELDS',
  },
]

function AnimatedNumber({ value, start }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start || value === null) return

    let animationFrame
    const duration = 2000
    let startTime = null

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp

      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 4)

      setCount(Math.floor(easedProgress * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        setCount(value)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [start, value])

  if (value === null) {
    return <span className="inline-block">∞</span>
  }

  return <span>{count.toLocaleString('en-US')}</span>
}

function PlatformStats() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.35,
      }
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative overflow-hidden px-5 py-16 md:px-10 md:py-20">

      <div
        ref={sectionRef}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-white/10 bg-[#102A56] px-4 py-9 shadow-[0_25px_70px_rgba(16,42,86,0.16)] sm:px-9 md:rounded-[36px] md:px-14 md:py-12"
      >

        {/* BACKGROUND DECORATION */}
        <div className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-[#0043FE]/25 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-40 left-[25%] h-80 w-80 rounded-full bg-[#4C8DFF]/15 blur-[100px]" />

        <div className="relative z-10">

          {/* SECTION HEADING */}
          <div
            className={`mb-9 text-center transition-all duration-1000 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-5 opacity-0'
            }`}
          >
            <span className="text-[10px] font-black tracking-[0.35em] text-[#8EB7FF] sm:text-xs">
              NEXORA · BY THE NUMBERS
            </span>

            <h2 className="mt-3 text-xl font-black text-white sm:text-2xl">
              عالم من المعرفة، <span className="text-[#8EB7FF]">بلا حدود.</span>
            </h2>
          </div>

          {/* HORIZONTAL STATS */}
          <div className="grid grid-cols-4">

            {stats.map((stat, index) => (
              <div
                key={stat.english}
                className={`relative flex min-w-0 flex-col items-center justify-center px-1 py-3 text-center transition-all duration-700 sm:px-3 ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-6 opacity-0'
                }`}
                style={{
                  transitionDelay: `${index * 150}ms`,
                }}
              >

                {index !== 0 && (
                  <span className="absolute right-0 top-1/2 h-12 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-white/25 to-transparent sm:h-16" />
                )}

                <span className="whitespace-nowrap text-xl font-black tabular-nums text-white sm:text-3xl md:text-5xl">
                  <AnimatedNumber
                    value={stat.value}
                    start={isVisible}
                  />
                  {stat.value !== null && (
                    <span className="text-[#75A8FF]">+</span>
                  )}
                </span>

                <span className="mt-2 text-[9px] font-bold leading-5 text-[#E6F0FF] sm:text-xs md:text-sm">
                  {stat.label}
                </span>

                <span className="mt-1 hidden text-[8px] font-black tracking-[0.12em] text-[#8CA8D1]/70 sm:block md:text-[9px]">
                  {stat.english}
                </span>

                <span className="mt-3 h-1 w-5 rounded-full bg-[#4C8DFF]/70 transition-all duration-500" />

              </div>
            ))}

          </div>

          {/* BOTTOM ACCENT */}
          <div
            className={`mx-auto mt-8 h-px max-w-xs bg-gradient-to-r from-transparent via-[#8EB7FF]/50 to-transparent transition-all duration-1000 ${
              isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
            }`}
          />

        </div>
      </div>
    </section>
  )
}

export default PlatformStats

