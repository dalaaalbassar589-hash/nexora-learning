

import { useState } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import nexoraIcon from '../../assets/images/nexora-icon.png'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [exploreOpen, setExploreOpen] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()

  const links = [
    { name: 'الرئيسية', path: '/' },
    { name: 'الدورات', path: '/courses' },
    { name: 'من نحن', path: '/about' },
  ]

  const homeSections = [
    { name: 'الدورات المميزة', id: 'featured-courses', icon: '✦' },
    { name: 'عالم التعلّم', id: 'learning-universe', icon: '◉' },
    { name: 'لماذا Nexora؟', id: 'why-nexora', icon: '✧' },
    { name: 'قصص النجاح', id: 'student-success', icon: '🏆' },
  ]

  const aboutSections = [
    { name: 'كيف تتعلم معنا', id: 'our-story', icon: '◇' },
    { name: 'مجالاتنا التعليمية', id: 'learning-fields', icon: '⬡' },
  ]

  const linkStyle = ({ isActive }) =>
    `group relative py-2 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
      isActive
        ? 'text-[#0043FE]'
        : 'text-[#102A56] hover:text-[#0043FE]'
    } after:absolute after:bottom-0 after:right-1/2 after:h-[2px] after:w-0 after:translate-x-1/2 after:rounded-full after:bg-[#0043FE] after:transition-all after:duration-300 hover:after:w-full ${
      isActive ? 'after:!w-full' : ''
    }`

  // الانتقال إلى القسم مع مراعاة ارتفاع الناف بار
  const scrollToSection = (sectionId) => {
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
  }

  const goToSection = (section) => {
    setMenuOpen(false)
    setExploreOpen(false)

    if (location.pathname !== section.path) {
      navigate(section.path, {
        state: { scrollTo: section.id },
    })
      return
    }

    setTimeout(() => {
      scrollToSection(section.id)
    }, 400)
  }

  const goToProfile = () => {
    setMenuOpen(false)
    setExploreOpen(false)
    navigate('/profile')
  }

  const goToCourses = () => {
    setMenuOpen(false)
    setExploreOpen(false)
    navigate('/courses')
  }

  return (
    <header className="sticky top-5 z-50 mx-auto mt-5 w-[calc(100%-32px)] max-w-[1380px] rounded-[28px] border border-white/90 bg-[#E6F0FF]/55 shadow-[0_12px_45px_rgba(16,42,86,0.12)] backdrop-blur-2xl transition-all duration-300">

      <div className="flex h-[72px] items-center justify-between px-4 md:px-8 lg:px-10">

        {/* LOGO */}
        <button
          onClick={() => navigate('/')}
          className="flex shrink-0 items-center gap-2 md:gap-3"
          aria-label="Nexora Home"
        >
          <img
            src={nexoraIcon}
            alt="Nexora"
            className="h-[76px] w-[76px] object-contain md:h-[94px] md:w-[94px]"
          />

          <div className="flex flex-col items-start">
            <span className="text-[25px] font-extrabold leading-none tracking-[-1px] text-[#102A56] md:text-[28px]">
              Nexora
            </span>
            <span className="mt-1.5 text-[8px] font-bold tracking-[1.5px] text-[#0043FE] md:text-[9px] md:tracking-[2px]">
              LEARN BEYOND LIMITS
            </span>
          </div>
        </button>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">

          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={linkStyle}
            >
              {link.name}
            </NavLink>
          ))}

          {/* EXPLORE DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setExploreOpen(true)}
            onMouseLeave={() => setExploreOpen(false)}
          >
            <button
              onClick={() => setExploreOpen((prev) => !prev)}
              aria-expanded={exploreOpen}
              className={`group flex items-center gap-2 py-2 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                exploreOpen
                  ? 'text-[#0043FE]'
                  : 'text-[#102A56] hover:text-[#0043FE]'
              }`}
            >
              استكشف
              <span
                className={`text-xs transition-transform duration-300 ${
                  exploreOpen ? 'rotate-180' : ''
                }`}
              >
                ▼
              </span>
            </button>

            <div
              className={`absolute left-1/2 top-full w-[290px] -translate-x-1/2 pt-4 transition-all duration-300 ${
                exploreOpen
                  ? 'visible translate-y-0 opacity-100'
                  : 'invisible -translate-y-2 opacity-0'
              }`}
            >
              <div className="rounded-2xl border border-white/80 bg-white/95 p-3 shadow-[0_15px_45px_rgba(16,42,86,0.16)] backdrop-blur-xl">

                <p className="mb-2 px-3 pt-2 text-[10px] font-black tracking-[0.18em] text-[#8A9BB7]">
                  استكشف الصفحة الرئيسية
                </p>

                {homeSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() =>
                      goToSection({ ...section, path: '/' })
                    }
                    className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-right text-sm font-semibold text-[#102A56] transition-all duration-300 hover:translate-x-[-3px] hover:bg-[#E6F0FF] hover:text-[#0043FE]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E6F0FF] text-[#0043FE] transition-colors group-hover:bg-white">
                      {section.icon}
                    </span>
                    {section.name}
                  </button>
                ))}

                <div className="my-2 border-t border-[#E6ECF5]" />

                <p className="mb-2 px-3 pt-1 text-[10px] font-black tracking-[0.18em] text-[#8A9BB7]">
                  اكتشف Nexora
                </p>

                {aboutSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() =>
                      goToSection({ ...section, path: '/about' })
                    }
                    className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-right text-sm font-semibold text-[#102A56] transition-all duration-300 hover:translate-x-[-3px] hover:bg-[#E6F0FF] hover:text-[#0043FE]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E6F0FF] text-[#0043FE] transition-colors group-hover:bg-white">
                      {section.icon}
                    </span>
                    {section.name}
                  </button>
                ))}

              </div>
            </div>
          </div>
        </nav>

        {/* PROFILE + CTA */}
        <div className="hidden items-center gap-4 lg:flex">

          <button
            onClick={goToProfile}
            aria-label="الملف الشخصي"
            title="ملفي الشخصي"
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
              location.pathname === '/profile'
                ? 'border-[#0043FE] bg-[#0043FE] text-white'
                : 'border-[#B8D0FF] bg-white/80 text-[#0043FE] hover:border-[#0043FE] hover:bg-[#E6F0FF]'
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
            </svg>
          </button>

          <button
            onClick={goToCourses}
            className="flex items-center gap-3 rounded-full bg-[#0043FE] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,67,254,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#102A56] hover:shadow-[0_12px_30px_rgba(16,42,86,0.2)]"
          >
            ابدأ رحلة التعلّم
            <span className="text-lg">←</span>
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => {
            setMenuOpen((prev) => !prev)
            setExploreOpen(false)
          }}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E6F0FF] text-[#102A56] transition hover:bg-[#E6F0FF] lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className="text-2xl">
            {menuOpen ? '×' : '☰'}
          </span>
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-white/70 px-6 py-6 lg:hidden">
          <nav className="flex flex-col gap-5">

            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMenuOpen(false)}
                className={linkStyle}
              >
                {link.name}
              </NavLink>
            ))}

            <div className="border-t border-[#102A56]/10 pt-5">

              <p className="mb-4 text-sm font-black text-[#102A56]">
                استكشف الصفحة الرئيسية
              </p>

              <div className="flex flex-col gap-4">
                {homeSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() =>
                      goToSection({ ...section, path: '/' })
                    }
                    className="flex items-center gap-3 text-right text-sm font-semibold text-[#102A56] transition-colors hover:text-[#0043FE]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6F0FF] text-[#0043FE]">
                      {section.icon}
                    </span>
                    {section.name}
                  </button>
                ))}
              </div>

              <div className="my-5 border-t border-[#102A56]/10" />

              <p className="mb-4 text-sm font-black text-[#102A56]">
                اكتشف Nexora
              </p>

              <div className="flex flex-col gap-4">
                {aboutSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() =>
                      goToSection({ ...section, path: '/about' })
                    }
                    className="flex items-center gap-3 text-right text-sm font-semibold text-[#102A56] transition-colors hover:text-[#0043FE]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6F0FF] text-[#0043FE]">
                      {section.icon}
                    </span>
                    {section.name}
                  </button>
                ))}
              </div>
            </div>

            {/* MOBILE PROFILE */}
            <button
              onClick={goToProfile}
              className="flex w-full items-center gap-3 rounded-xl border border-[#DCE8FF] bg-white px-4 py-3.5 text-right font-bold text-[#102A56] transition hover:bg-[#E6F0FF]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E6F0FF] text-[#0043FE]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                </svg>
              </span>
              ملفي الشخصي
            </button>

            <button
              onClick={goToCourses}
              className="w-full rounded-xl bg-[#0043FE] px-6 py-3.5 font-bold text-white transition hover:bg-[#102A56]"
            >
              ابدأ رحلة التعلّم
            </button>

          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
