
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const location = useLocation()

  // الانتقال إلى القسم المطلوب بعد تغيير الصفحة
  useEffect(() => {
    const sectionId = location.state?.scrollTo

    if (!sectionId) {
      window.scrollTo({
        top: 0,
        behavior: 'instant',
      })

      setIsVisible(false)
      return
    }

    let firstFrame
    let secondFrame
    let scrollTimeout

    // ننتظر حتى يتم عرض الصفحة وتحديث أبعادها
    firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        scrollTimeout = setTimeout(() => {
          const target = document.getElementById(sectionId)

          if (!target) return

          const header = document.querySelector('header')
          const headerBottom = header
            ? header.getBoundingClientRect().bottom
            : 0

          const offset = headerBottom + 16

          const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            offset

          window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: 'smooth',
          })
        }, 300)
      })
    })

    return () => {
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(secondFrame)
      clearTimeout(scrollTimeout)
    }
  }, [location.key])

  // إظهار زر العودة للأعلى
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <button
      onClick={scrollToTop}
      aria-label="العودة إلى أعلى الصفحة"
      className={`fixed bottom-7 left-7 z-[100] flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[#0043FE] text-white shadow-[0_8px_25px_rgba(0,67,254,0.35)] transition-all duration-500 hover:-translate-y-1 hover:scale-110 hover:bg-[#102A56] ${
        isVisible
          ? 'visible translate-y-0 opacity-100'
          : 'invisible translate-y-5 opacity-0'
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    </button>
  )
}

export default ScrollToTop



