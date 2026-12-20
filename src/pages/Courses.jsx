
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import courses from '../data/courses'

import uiuxCover from '../assets/images/courses/course-uiux.png'
import reactCover from '../assets/images/courses/course-react.png'
import marketingCover from '../assets/images/courses/course-marketing.png'
import pythonImage from '../assets/images/courses/course-python.png'
import brandingImage from '../assets/images/courses/course-branding.png'
import cybersecurityImage from '../assets/images/courses/course-cybersecurity.png'

const courseImages = {
  uiux: uiuxCover,
  react: reactCover,
  marketing: marketingCover,
  python: pythonImage,
  branding: brandingImage,
  cybersecurity: cybersecurityImage,
}

const categories = [
  'الكل',
  'التصميم',
  'البرمجة',
  'التسويق',
  'التقنية',
]

const sortOptions = [
  { value: 'default', label: 'الترتيب الافتراضي' },
  { value: 'price-low', label: 'السعر: من الأقل للأعلى' },
  { value: 'price-high', label: 'السعر: من الأعلى للأقل' },
  { value: 'rating', label: 'الأعلى تقييماً' },
]

function Courses() {
  const navigate = useNavigate()
  const searchRef = useRef(null)

  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('الكل')
  const [sortBy, setSortBy] = useState('default')
  const [allCourses, setAllCourses] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const [showSuggestions, setShowSuggestions] = useState(false)
  const [activeSuggestion, setActiveSuggestion] = useState(-1)

  // Load local courses data
  useEffect(() => {
    const loadCourses = () => {
      setAllCourses(courses)
      setIsLoading(false)
    }

    loadCourses()
  }, [])

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowSuggestions(false)
        setActiveSuggestion(-1)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Smart search suggestions
  const suggestions = useMemo(() => {
    if (!search.trim()) return []

    const query = search.trim().toLowerCase()

    return allCourses
      .filter((course) => {
        return (
          course.title.toLowerCase().includes(query) ||
          course.instructor.toLowerCase().includes(query) ||
          course.category.toLowerCase().includes(query)
        )
      })
      .slice(0, 5)
  }, [allCourses, search])

  // Search, filter and sort courses
  const filteredCourses = useMemo(() => {
    let result = [...allCourses]

    if (search.trim()) {
      const query = search.trim().toLowerCase()

      result = result.filter((course) =>
        course.title.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query)
      )
    }

    if (activeCategory !== 'الكل') {
      result = result.filter(
        (course) => course.category === activeCategory
      )
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating)
    }

    return result
  }, [allCourses, search, activeCategory, sortBy])

  // Navigate to selected course
  const openCourse = (courseId) => {
    setShowSuggestions(false)
    setActiveSuggestion(-1)
    navigate(`/courses/${courseId}`)
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F6FA]">

      
      {/* Hero */}
      <section className="relative isolate overflow-hidden px-6 pb-20 pt-24 md:px-10 md:pb-24 md:pt-28">

        {/* Main Background */}
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(135deg,#F4F6FA_0%,#EAF2FF_48%,#F4F6FA_100%)]" />

        {/* Soft Light Effects */}
        <div className="pointer-events-none absolute -right-40 -top-32 -z-10 h-[520px] w-[520px] rounded-full bg-[#0043FE]/10 blur-[130px]" />

        <div className="pointer-events-none absolute -bottom-48 -left-32 -z-10 h-[480px] w-[480px] rounded-full bg-[#8BB8FF]/20 blur-[120px]" />

        <div className="pointer-events-none absolute left-[38%] top-[-180px] -z-10 h-[380px] w-[380px] rounded-full bg-white/80 blur-[100px]" />

        {/* Subtle Dot Pattern */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.22]"
          style={{
            backgroundImage: 'radial-gradient(#0043FE 0.8px, transparent 0.8px)',
            backgroundSize: '28px 28px',
            maskImage: 'linear-gradient(to bottom, black, transparent 90%)',
          }}
        />

        

{/* Decorative Orbital Rings */}

{/* Right Rings */}
<div className="pointer-events-none absolute -right-36 top-1/2 -z-10 h-[480px] w-[480px] -translate-y-1/2 rounded-full border-2 border-[#0043FE]/15 shadow-[0_0_45px_rgba(0,67,254,0.06)] max-md:-right-28 max-md:h-[250px] max-md:w-[250px]" />

<div className="pointer-events-none absolute -right-20 top-1/2 -z-10 h-[360px] w-[360px] -translate-y-1/2 rounded-full border-2 border-[#0043FE]/20 max-md:-right-14 max-md:h-[190px] max-md:w-[190px]" />

<div className="pointer-events-none absolute -right-2 top-1/2 -z-10 h-[240px] w-[240px] -translate-y-1/2 rounded-full border border-[#0043FE]/20 max-md:hidden" />

{/* Left Rings */}
<div className="pointer-events-none absolute -left-40 top-1/2 -z-10 h-[460px] w-[460px] -translate-y-1/2 rounded-full border-2 border-[#0043FE]/15 shadow-[0_0_45px_rgba(0,67,254,0.06)] max-md:-left-28 max-md:h-[250px] max-md:w-[250px]" />

<div className="pointer-events-none absolute -left-20 top-1/2 -z-10 h-[320px] w-[320px] -translate-y-1/2 rounded-full border-2 border-[#0043FE]/20 max-md:-left-14 max-md:h-[190px] max-md:w-[190px]" />



        {/* Floating Decorative Elements */}
        <div className="pointer-events-none absolute right-[15%] top-[22%] -z-10 h-3 w-3 animate-pulse rounded-full bg-[#0043FE]/30 shadow-[0_0_25px_8px_rgba(0,67,254,0.12)]" />

        <div className="pointer-events-none absolute left-[18%] top-[30%] -z-10 h-2 w-2 animate-pulse rounded-full bg-[#0043FE]/40 [animation-delay:700ms]" />

        <div className="pointer-events-none absolute bottom-[18%] right-[28%] -z-10 h-2.5 w-2.5 animate-pulse rounded-full bg-[#8BB8FF] [animation-delay:1200ms]" />

        {/* Hero Content */}
        <div className="relative mx-auto max-w-[1440px] text-center">

          <div
            data-aos="fade-down"
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#0043FE]/10 bg-white/80 px-5 py-2.5 shadow-[0_8px_30px_rgba(0,67,254,0.06)] backdrop-blur-md"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#0043FE]" />

            <span className="text-sm font-bold text-[#0043FE]">
              مساحة واسعة لاكتشاف إمكانياتك
            </span>
          </div>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-4xl font-extrabold leading-[1.5] text-[#102A56] md:text-6xl"
          >
            اكتشف عالم

            <span className="relative mx-3 inline-block text-[#0043FE]">
              المعرفة
              <span className="absolute -bottom-1 right-0 h-1.5 w-full rounded-full bg-[#0043FE]/15" />
            </span>

            وابدأ رحلتك
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mx-auto mt-6 max-w-2xl text-base leading-[2] text-[#64748B] md:text-lg"
          >
            تعلّم مهارات جديدة، وطوّر خبراتك، واختر من مجموعة
            دورات صُمّمت لتساعدك على بناء مستقبل مهني مليء بالفرص.
          </p>

          <div
            data-aos="zoom-in"
            data-aos-delay="300"
            className="mt-10 flex flex-wrap items-center justify-center gap-5 text-sm font-bold text-[#64748B]"
          >
            <span className="flex items-center gap-2">
              <span className="text-[#0043FE]">✦</span>
              محتوى متنوع
            </span>

            <span className="h-1 w-1 rounded-full bg-[#CBD5E1]" />

            <span className="flex items-center gap-2">
              <span className="text-[#0043FE]">✦</span>
              تعلّم بمرونة
            </span>

            <span className="h-1 w-1 rounded-full bg-[#CBD5E1]" />

            <span className="flex items-center gap-2">
              <span className="text-[#0043FE]">✦</span>
              طوّر مستقبلك
            </span>
          </div>

        </div>
      </section>


      {/* Courses Content */}
      <section className="relative px-5 pb-24 md:px-10 lg:px-16">

        <div className="mx-auto max-w-[1440px]">

          {/* Section Heading */}
          <div
            data-aos="fade-up"
            className="mb-9 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <span className="text-sm font-extrabold text-[#0043FE]">
                مكتبة Nexora التعليمية
              </span>

              <h2 className="mt-2 text-3xl font-extrabold text-[#102A56] md:text-4xl">
                ابحث عن دورتك القادمة
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#94A3B8] md:text-base">
                اكتشف المجال الذي يثير شغفك، واختر الدورة التي تناسب طموحك.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-bold text-[#64748B]">
              <span className="text-2xl font-extrabold text-[#0043FE]">
                {filteredCourses.length}
              </span>

              دورة متاحة
            </div>
          </div>

          {/* Search and Filters */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="mb-10 rounded-[28px] border border-[#E5EAF3] bg-white p-5 shadow-[0_12px_40px_rgba(16,42,86,0.05)] md:p-7"
          >

            {/* Smart Search */}
            <div ref={searchRef} className="relative mb-6">

              <svg
                className="absolute right-5 top-7 -translate-y-1/2 text-[#94A3B8]"
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setShowSuggestions(true)
                  setActiveSuggestion(-1)
                }}
                onFocus={() => setShowSuggestions(true)}
                onKeyDown={(e) => {
                  if (!showSuggestions || !search.trim()) return

                  if (e.key === 'ArrowDown') {
                    e.preventDefault()

                    setActiveSuggestion((prev) =>
                      Math.min(prev + 1, suggestions.length - 1)
                    )
                  }

                  if (e.key === 'ArrowUp') {
                    e.preventDefault()

                    setActiveSuggestion((prev) =>
                      Math.max(prev - 1, -1)
                    )
                  }

                  if (
                    e.key === 'Enter' &&
                    activeSuggestion >= 0 &&
                    suggestions[activeSuggestion]
                  ) {
                    e.preventDefault()
                    openCourse(suggestions[activeSuggestion].id)
                  }

                  if (e.key === 'Escape') {
                    setShowSuggestions(false)
                    setActiveSuggestion(-1)
                  }
                }}
                placeholder="ابحث عن دورة أو مدرب..."
                autoComplete="off"
                aria-label="البحث عن الدورات"
                aria-expanded={showSuggestions && !!search.trim()}
                className="h-14 w-full rounded-2xl border border-[#E8EDF5] bg-[#F8FAFD] pr-14 pl-12 text-sm font-medium text-[#102A56] outline-none transition-all placeholder:text-[#AAB4C4] focus:border-[#0043FE]/50 focus:bg-white focus:ring-4 focus:ring-[#0043FE]/5"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('')
                    setShowSuggestions(false)
                    setActiveSuggestion(-1)
                  }}
                  aria-label="مسح البحث"
                  className="absolute left-5 top-7 -translate-y-1/2 text-xl text-[#94A3B8] transition-colors hover:text-[#0043FE]"
                >
                  ×
                </button>
              )}

              {/* Suggestions Dropdown */}
              {showSuggestions && search.trim() && (

                <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-full overflow-hidden rounded-2xl border border-[#E5EAF3] bg-white p-2 shadow-[0_18px_50px_rgba(16,42,86,0.14)]">

                  <div className="px-4 pb-2 pt-3 text-xs font-extrabold text-[#94A3B8]">
                    اقتراحات البحث
                  </div>

                  {suggestions.length > 0 ? (

                    suggestions.map((course, index) => (
                      <button
                        key={course.id}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => openCourse(course.id)}
                        onMouseEnter={() => setActiveSuggestion(index)}
                        className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-right transition-all ${
                          activeSuggestion === index
                            ? 'bg-[#E6F0FF]'
                            : 'hover:bg-[#F8FAFD]'
                        }`}
                      >

                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F0FF] text-lg font-extrabold text-[#0043FE]">
                          ✦
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-extrabold text-[#102A56]">
                            {course.title}
                          </p>

                          <p className="mt-1 text-xs text-[#94A3B8]">
                            {course.instructor} · {course.category}
                          </p>
                        </div>

                        <span className="text-[#0043FE]">
                          ←
                        </span>

                      </button>
                    ))

                  ) : (

                    <div className="px-4 py-6 text-center">
                      <p className="text-sm font-bold text-[#102A56]">
                        لا توجد اقتراحات مطابقة
                      </p>

                      <p className="mt-1 text-xs text-[#94A3B8]">
                        جرّب كتابة اسم دورة أو مدرب آخر.
                      </p>
                    </div>

                  )}

                </div>
              )}

            </div>

            {/* Categories and Sorting */}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              {/* Categories */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="ml-2 text-sm font-extrabold text-[#102A56]">
                  التصنيف:
                </span>

                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                      activeCategory === category
                        ? 'bg-[#0043FE] text-white shadow-[0_6px_18px_rgba(0,67,254,0.22)]'
                        : 'border border-[#E8EDF5] bg-white text-[#64748B] hover:border-[#0043FE]/30 hover:bg-[#E6F0FF] hover:text-[#0043FE]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Sorting */}
              <div className="flex shrink-0 items-center gap-3">
                <label
                  htmlFor="course-sort"
                  className="shrink-0 text-sm font-bold text-[#64748B]"
                >
                  ترتيب حسب
                </label>

                <select
                  id="course-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-11 min-w-0 flex-1 rounded-xl border border-[#E8EDF5] bg-[#F8FAFD] px-4 text-sm font-bold text-[#102A56] outline-none transition-colors focus:border-[#0043FE] sm:min-w-[205px]"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </div>

          {/* Courses Grid */}
          {isLoading ? (

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-[440px] animate-pulse rounded-[28px] bg-white"
                />
              ))}
            </div>

          ) : filteredCourses.length > 0 ? (

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">

              {filteredCourses.map((course, index) => (

                <article
                  key={course.id}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(index * 80, 240)}
                  className="group relative overflow-hidden rounded-[28px] border border-[#E8EDF6] bg-white shadow-[0_10px_40px_rgba(16,42,86,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-[#0043FE]/20 hover:shadow-[0_24px_55px_rgba(16,42,86,0.12)]"
                >

                  {/* Course Image */}
                  <div className="relative h-[225px] overflow-hidden bg-[#E6F0FF]">

                    <img
                      src={courseImages[course.image] || uiuxCover}
                      alt={course.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#102A56]/60 via-transparent to-[#102A56]/10" />

                    <span className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#0043FE] shadow-lg">
                      {course.badge}
                    </span>

                    <span className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-white/20 px-4 py-2 text-[10px] font-extrabold tracking-[2px] text-white backdrop-blur-md">
                      NEXORA LEARNING
                    </span>

                  </div>

                  {/* Course Information */}
                  <div className="p-6">

                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="rounded-full bg-[#E6F0FF] px-3 py-1.5 text-xs font-bold text-[#0043FE]">
                        {course.category}
                      </span>

                      <div className="flex items-center gap-1.5 text-sm font-bold text-[#102A56]">
                        <span className="text-amber-400">★</span>
                        {course.rating}

                        <span className="font-medium text-[#94A3B8]">
                          ({course.students.toLocaleString('en-US')})
                        </span>
                      </div>
                    </div>

                    <h3 className="min-h-[64px] text-xl font-extrabold leading-[1.6] text-[#102A56] transition-colors duration-300 group-hover:text-[#0043FE]">
                      {course.title}
                    </h3>

                    <div className="mt-4 flex items-center gap-3 border-b border-[#EDF1F7] pb-5">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E6F0FF] text-lg font-extrabold text-[#0043FE]">
                        {course.instructor.charAt(0)}
                      </div>

                      <div>
                        <p className="text-sm font-bold text-[#102A56]">
                          {course.instructor}
                        </p>

                        <p className="mt-0.5 text-xs text-[#94A3B8]">
                          {course.instructorTitle}
                        </p>
                      </div>

                    </div>

                    {/* Course Footer */}
                    <div className="mt-5 flex items-center justify-between gap-3">

                      <div>
                        <p className="text-xs text-[#94A3B8]">
                          سعر الدورة
                        </p>

                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-2xl font-extrabold text-[#0043FE]">
                            ${course.price}
                          </span>

                          <span className="text-sm text-[#AAB4C4] line-through">
                            ${course.originalPrice}
                          </span>
                        </div>
                      </div>

                      <Link
                        to={`/courses/${course.id}`}
                        className="group/button inline-flex items-center gap-2 rounded-full bg-[#102A56] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#0043FE] hover:shadow-[0_8px_20px_rgba(0,67,254,0.2)]"
                      >
                        اكتشف الدورة

                        <span className="transition-transform duration-300 group-hover/button:-translate-x-1">
                          ←
                        </span>
                      </Link>

                    </div>
                  </div>

                </article>

              ))}

            </div>

          ) : (

            /* Empty State */
            <div
              data-aos="zoom-in"
              className="rounded-[30px] border border-[#E5EAF3] bg-white px-6 py-16 text-center shadow-sm"
            >

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E6F0FF] text-4xl text-[#0043FE]">
                ⌕
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-[#102A56]">
                لم نعثر على دورة مطابقة
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#94A3B8]">
                جرّب البحث بكلمات مختلفة أو غيّر التصنيف،
                فقد تجد الدورة التي تبحث عنها.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setActiveCategory('الكل')
                  setSortBy('default')
                  setShowSuggestions(false)
                  setActiveSuggestion(-1)
                }}
                className="mt-7 rounded-full bg-[#0043FE] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-1 hover:bg-[#102A56]"
              >
                عرض جميع الدورات
              </button>

            </div>

          )}

          {/* Bottom Note */}
          <div
            data-aos="fade-up"
            className="mt-14 flex items-center justify-center gap-3 text-sm font-medium text-[#94A3B8]"
          >
            <span className="h-px w-12 bg-[#DCE5F3]" />

            <span>كل مهارة جديدة هي خطوة نحو مستقبل أفضل</span>

            <span className="h-px w-12 bg-[#DCE5F3]" />
          </div>

        </div>
      </section>

    </main>
  )
}

export default Courses

