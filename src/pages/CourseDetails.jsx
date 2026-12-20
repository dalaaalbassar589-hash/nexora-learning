
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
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

const learningSteps = [
  {
    number: '01',
    title: 'اكتشف الأساسيات',
    description: 'ابدأ بفهم المفاهيم والمبادئ الأساسية للمجال.',
    icon: '◈',
  },
  {
    number: '02',
    title: 'ابنِ مهاراتك',
    description: 'تعرّف على الأدوات والتقنيات وطبّق ما تتعلمه.',
    icon: '⌘',
  },
  {
    number: '03',
    title: 'طبّق عملياً',
    description: 'حوّل المعرفة إلى تمارين وتجارب ومشاريع تطبيقية.',
    icon: '✳',
  },
  {
    number: '04',
    title: 'انطلق بثقة',
    description: 'اجمع مهاراتك في مشروع نهائي يعكس ما تعلمته.',
    icon: '↗',
  },
]

const curriculum = [
  {
    title: 'مقدمة وأساسيات المجال',
    description: 'التعرف على المجال والمفاهيم الأساسية.',
    lessons: 'التأسيس والفهم',
  },
  {
    title: 'الأدوات والتقنيات',
    description: 'التعرف على الأدوات وطرق استخدامها.',
    lessons: 'الأدوات والتطبيق',
  },
  {
    title: 'التطبيق العملي',
    description: 'تنفيذ تمارين ومشاريع تطبيقية.',
    lessons: 'التدريب والممارسة',
  },
  {
    title: 'المشروع النهائي',
    description: 'تطبيق شامل لما تعلمته خلال الدورة.',
    lessons: 'التطبيق النهائي',
  },
]

function CourseDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const course = courses.find((item) => item.id === Number(id))
  const courseImage = course ? courseImages[course.image] : null

  // Enrollment states
  const [isEnrolled, setIsEnrolled] = useState(() => {
    try {
      const savedCourses = JSON.parse(
        localStorage.getItem('nexora-enrollments') || '[]'
      )

      return savedCourses.includes(Number(id))
    } catch {
      return false
    }
  })

  const [showEnrollmentSuccess, setShowEnrollmentSuccess] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })

    try {
      const savedCourses = JSON.parse(
        localStorage.getItem('nexora-enrollments') || '[]'
      )

      setIsEnrolled(savedCourses.includes(Number(id)))
    } catch {
      setIsEnrolled(false)
    }
  }, [id])

  const backToCourses = () => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    navigate('/courses')
  }

  // Save course enrollment locally
  const handleEnrollment = () => {
    try {
      const savedCourses = JSON.parse(
        localStorage.getItem('nexora-enrollments') || '[]'
      )

      const updatedCourses = [
        ...new Set([...savedCourses, Number(id)]),
      ]

      localStorage.setItem(
        'nexora-enrollments',
        JSON.stringify(updatedCourses)
      )
    } catch {
      // Keep the current session state even if local storage is unavailable
    }

    setIsEnrolled(true)
    setShowEnrollmentSuccess(true)
  }

  if (!course) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <span className="mb-5 text-6xl">📚</span>

        <h1 className="mb-3 text-3xl font-black text-[#102A56]">
          لم نعثر على هذه الدورة
        </h1>

        <p className="mb-7 text-[#64748B]">
          ربما تم حذف الدورة أو أن الرابط غير صحيح.
        </p>

        <button
          onClick={backToCourses}
          className="rounded-2xl bg-[#0043FE] px-7 py-3 font-bold text-white transition hover:-translate-y-1 hover:shadow-lg"
        >
          العودة إلى الدورات
        </button>
      </main>
    )
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F6FA] pb-20">

      {/* Top Navigation */}
      <div className="mx-auto max-w-7xl px-5 pt-7 md:px-10">
        <div
          className="flex flex-wrap items-center justify-between gap-4"
          data-aos="fade-down"
        >
          <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#8290A5]">
            <Link to="/" className="transition hover:text-[#0043FE]">
              الرئيسية
            </Link>

            <span>/</span>

            <span className="text-[#0043FE]">تفاصيل الدورة</span>
          </div>

          <button
            onClick={backToCourses}
            className="group inline-flex items-center gap-3 rounded-full border border-[#DCE7F7] bg-white px-5 py-3 text-sm font-black text-[#102A56] shadow-sm transition hover:-translate-y-1 hover:border-[#0043FE]/30 hover:text-[#0043FE] hover:shadow-lg"
          >
            <span className="transition group-hover:-translate-x-1">→</span>
            استكشف جميع الدورات
          </button>
        </div>
      </div>

      {/* Cinematic Course Hero */}
      <section className="relative mx-auto mt-7 max-w-[1440px] overflow-hidden rounded-[32px] bg-[#071632] px-5 py-12 md:mx-8 md:rounded-[40px] md:px-12 md:py-16 lg:px-16">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[430px] w-[430px] rounded-full bg-[#0043FE]/25 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[400px] w-[400px] rounded-full bg-[#3988FF]/15 blur-[110px]" />

        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-full opacity-[0.12]"
          style={{
            backgroundImage: 'radial-gradient(#9CCBFF 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">

          {/* Hero Text */}
          <div data-aos="fade-left">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] px-5 py-2.5 backdrop-blur-xl">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#65B7FF]" />

              <span className="text-xs font-black tracking-[0.18em] text-[#B8D7FF]">
                NEXORA LEARNING EXPERIENCE
              </span>
            </div>

            <div className="mb-5 flex flex-wrap gap-3">
              <span className="rounded-full bg-[#0043FE]/20 px-4 py-2 text-sm font-bold text-[#9DC5FF]">
                {course.category}
              </span>

              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold text-white/75">
                {course.level}
              </span>

              {course.badge && (
                <span className="rounded-full border border-[#9DC5FF]/20 bg-[#9DC5FF]/10 px-4 py-2 text-sm font-bold text-[#B8D7FF]">
                  ✦ {course.badge}
                </span>
              )}
            </div>

            <h1 className="max-w-2xl text-3xl font-black leading-[1.55] text-white sm:text-4xl md:text-5xl lg:text-[54px]">
              {course.title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-9 text-[#B8C8DF] md:text-lg">
              {course.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm font-bold text-white/80">
              <span className="flex items-center gap-2">
                <span className="text-lg text-[#FFD76A]">★</span>
                {course.rating} التقييم
              </span>

              <span className="flex items-center gap-2">
                <span className="text-lg text-[#8FC2FF]">♧</span>
                {course.students.toLocaleString('en-US')} طالب
              </span>

              <span className="flex items-center gap-2">
                <span className="text-lg text-[#8FC2FF]">◷</span>
                {course.duration}
              </span>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                onClick={() =>
                  document.getElementById('enrollment')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                  })
                }
                className="rounded-2xl bg-[#0043FE] px-7 py-4 font-black text-white shadow-[0_12px_35px_rgba(0,67,254,0.35)] transition hover:-translate-y-1 hover:bg-[#2360FF]"
              >
                ابدأ رحلتك الآن <span className="mr-2">←</span>
              </button>

              <button
                onClick={backToCourses}
                className="rounded-2xl border border-white/20 bg-white/[0.06] px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                تصفّح دورات أخرى
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div
            className="relative mx-auto w-full max-w-[540px]"
            data-aos="zoom-in"
          >
            <div className="absolute -inset-5 rounded-[38px] bg-[#2375FF]/20 blur-3xl" />

            <div className="relative rotate-1 overflow-hidden rounded-[30px] border border-white/20 bg-white/10 p-2 shadow-[0_30px_90px_rgba(0,0,0,0.35)] transition duration-700 hover:rotate-0">
              <img
                src={courseImage}
                alt={course.title}
                className="h-[260px] w-full rounded-[23px] object-cover sm:h-[320px] md:h-[360px]"
              />

              <div className="absolute inset-x-2 bottom-2 rounded-b-[23px] bg-gradient-to-t from-[#071632]/90 via-[#071632]/30 to-transparent p-6 pt-16">
                <p className="text-xs font-black tracking-[0.2em] text-[#9DC5FF]">
                  YOUR NEXT CHAPTER
                </p>

                <p className="mt-2 text-xl font-black text-white">
                  تعلّم. طبّق. تطوّر.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-2 rounded-2xl border border-white/20 bg-[#102A56]/90 px-5 py-4 shadow-xl backdrop-blur-xl sm:-left-7">
              <p className="text-xs font-bold text-[#AFC8EA]">
                محتوى تعليمي
              </p>

              <p className="mt-1 text-xl font-black text-white">
                {course.lessons} درس
              </p>
            </div>

            <div className="absolute -right-2 -top-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-[#16458D]/90 text-3xl text-[#B8D7FF] shadow-xl backdrop-blur-xl sm:-right-7">
              ✦
            </div>
          </div>
        </div>
      </section>

      {/* Main Content - Full Width Layout */}
      <div className="mx-auto mt-16 max-w-[1440px] space-y-9 px-5 md:px-10">

        {/* About */}
        <section
          data-aos="fade-up"
          className="rounded-[30px] border border-white bg-white p-7 shadow-[0_12px_40px_rgba(16,42,86,0.045)] md:p-9"
        >
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F0FF] text-2xl text-[#0043FE]">
              ◈
            </span>

            <div>
              <p className="mb-1 text-xs font-black tracking-widest text-[#0043FE]">
                ABOUT THE COURSE
              </p>

              <h2 className="text-2xl font-black text-[#102A56]">
                عن هذه الدورة
              </h2>
            </div>
          </div>

          <p className="max-w-5xl text-base leading-9 text-[#64748B] md:text-lg">
            {course.description}
            {' '}ستأخذك هذه الدورة في رحلة تعليمية منظمة تجمع بين المعرفة النظرية والتطبيق العملي، لتتمكن من تطوير مهاراتك وبناء خبرتك بثقة.
          </p>
        </section>

        {/* What You Will Learn */}
        <section
          data-aos="fade-up"
          className="relative overflow-hidden rounded-[32px] border border-white bg-gradient-to-br from-white via-white to-[#EDF4FF] p-7 shadow-[0_18px_45px_rgba(16,42,86,0.07)] md:p-9"
        >
          <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#B8D0FF]/30 blur-[75px]" />

          <div className="relative mb-9">
            <p className="mb-2 text-xs font-black tracking-[0.2em] text-[#0043FE]">
              WHAT YOU WILL LEARN
            </p>

            <h2 className="text-2xl font-black text-[#102A56] md:text-3xl">
              ماذا ستتعلم؟
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-8 text-[#8290A5] md:text-base">
              مهارات عملية ومعارف جديدة تساعدك على الانتقال من الفهم إلى التطبيق بثقة.
            </p>
          </div>

          <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: '◈',
                number: '01',
                title: 'فهم الأساسيات',
                description: 'تعرّف على المفاهيم والمبادئ الرئيسية وابنِ قاعدة معرفية قوية.',
              },
              {
                icon: '⌘',
                number: '02',
                title: 'إتقان الأدوات',
                description: 'اكتشف الأدوات والتقنيات الحديثة المستخدمة في هذا المجال.',
              },
              {
                icon: '✳',
                number: '03',
                title: 'التطبيق العملي',
                description: 'حوّل ما تتعلمه إلى تمارين وتجارب ومهام تطبيقية.',
              },
              {
                icon: '↗',
                number: '04',
                title: 'بناء المشاريع',
                description: 'طوّر مهاراتك من خلال تنفيذ أفكار ومشاريع تعكس قدراتك.',
              },
            ].map((item, index) => (
              <div
                key={item.number}
                className="group relative min-h-[190px] overflow-hidden rounded-[25px] border border-[#DFEAFE] bg-white p-6 shadow-[0_10px_25px_rgba(16,42,86,0.07)] transition-all duration-500 hover:-translate-y-2 hover:rotate-[-0.5deg] hover:border-[#9FC3FF] hover:shadow-[0_24px_45px_rgba(0,67,254,0.15)]"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-[#E6F0FF] opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />

                <div className="relative flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-[19px] bg-gradient-to-br from-[#EAF2FF] to-[#C9DEFF] text-2xl font-black text-[#0043FE] shadow-[inset_0_2px_5px_rgba(255,255,255,0.8),0_6px_14px_rgba(0,67,254,0.10)] transition duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-[0_8px_22px_rgba(0,67,254,0.2)]">
                    {item.icon}
                  </div>

                  <span className="text-sm font-black tracking-widest text-[#B8CBE8] transition group-hover:text-[#0043FE]">
                    {item.number}
                  </span>
                </div>

                <h3 className="relative mt-6 text-lg font-black text-[#102A56] transition group-hover:text-[#0043FE]">
                  {item.title}
                </h3>

                <p className="relative mt-3 text-sm leading-7 text-[#8290A5]">
                  {item.description}
                </p>

                <div className="absolute bottom-0 right-0 h-1 w-0 rounded-full bg-gradient-to-l from-[#0043FE] to-[#72B5FF] transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        </section>

        {/* Journey + Instructor */}
        <div className="grid items-stretch gap-7 xl:grid-cols-[1.15fr_0.85fr]">

          {/* Learning Journey */}
          <section
            data-aos="fade-up"
            className="relative overflow-hidden rounded-[32px] bg-[#081A3B] p-7 shadow-[0_20px_55px_rgba(16,42,86,0.13)] md:p-9"
          >
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#0043FE]/25 blur-[90px]" />

            <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-[#3988FF]/15 blur-[80px]" />

            <div className="relative">
              <div className="mb-3 text-xs font-black tracking-[0.2em] text-[#83B8FF]">
                YOUR LEARNING JOURNEY
              </div>

              <h2 className="text-2xl font-black leading-relaxed text-white md:text-3xl">
                من أول خطوة... إلى إنجازك القادم.
              </h2>

              <p className="mt-4 leading-8 text-[#B7C9E2]">
                كل مهارة تبدأ بفكرة، وكل إنجاز يبدأ بخطوة. اكتشف كيف يمكن أن تكون رحلتك التعليمية عبر مراحل متدرجة.
              </p>

              <div className="relative mt-9 grid gap-x-6 gap-y-8 sm:grid-cols-2">
                {learningSteps.map((step) => (
                  <div key={step.number} className="relative">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-[19px] border border-[#72ADFF]/25 bg-[#17427C] text-2xl font-black text-[#B9D9FF] shadow-[0_0_30px_rgba(0,67,254,0.18)]">
                      {step.icon}
                    </div>

                    <p className="mb-2 text-xs font-black tracking-widest text-[#77B4FF]">
                      STEP {step.number}
                    </p>

                    <h3 className="mb-2 text-lg font-black text-white">
                      {step.title}
                    </h3>

                    <p className="text-sm leading-7 text-[#B7C9E2]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <p className="font-bold text-white">
                  مستقبلك يبدأ بما تتعلمه اليوم.
                </p>

                <span className="text-xs font-black tracking-widest text-[#83B8FF]">
                  LEARN BEYOND LIMITS ✦
                </span>
              </div>
            </div>
          </section>

          {/* Instructor */}
          <section
            data-aos="fade-up"
            className="relative overflow-hidden rounded-[32px] border border-white bg-white p-7 shadow-[0_18px_45px_rgba(16,42,86,0.07)] md:p-9"
          >
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#DCEAFF]/60 blur-[75px]" />

            <div className="relative">
              <p className="mb-2 text-xs font-black tracking-[0.2em] text-[#0043FE]">
                MEET YOUR INSTRUCTOR
              </p>

              <h2 className="mb-7 text-2xl font-black text-[#102A56] md:text-3xl">
                تعرّف على مدربك
              </h2>

              <div className="group relative overflow-hidden rounded-[27px] border border-[#DCE9FC] bg-gradient-to-l from-[#EDF4FF] via-white to-white p-6 shadow-[0_12px_30px_rgba(16,42,86,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_45px_rgba(0,67,254,0.13)]">
                <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#C7DCFF]/50 blur-3xl transition duration-500 group-hover:bg-[#A9C9FF]/60" />

                <div className="relative flex flex-col gap-6">
                  <div className="relative mx-auto">
                    <div className="absolute -inset-2 rounded-[29px] bg-gradient-to-br from-[#0043FE]/30 to-[#8DBBFF]/20 opacity-60 blur-md transition duration-500 group-hover:opacity-100" />

                    <div className="relative flex h-24 w-24 items-center justify-center rounded-[25px] border border-white bg-gradient-to-br from-[#DCEAFF] to-[#A9C9FF] text-5xl shadow-[0_12px_25px_rgba(0,67,254,0.15)] transition duration-500 group-hover:rotate-3 group-hover:scale-105">
                      👨‍🏫
                    </div>

                    <span className="absolute -bottom-2 -left-2 flex h-8 w-8 items-center justify-center rounded-xl border-2 border-white bg-[#0043FE] text-sm font-black text-white shadow-lg">
                      ✓
                    </span>
                  </div>

                  <div className="text-center">
                    <span className="inline-block rounded-full bg-[#E6F0FF] px-3 py-1.5 text-[10px] font-black tracking-widest text-[#0043FE]">
                      NEXORA INSTRUCTOR
                    </span>

                    <h3 className="mt-3 text-2xl font-black text-[#102A56]">
                      {course.instructor}
                    </h3>

                    <p className="mt-2 font-bold text-[#0043FE]">
                      {course.instructorTitle}
                    </p>

                    <p className="mt-3 text-sm leading-7 text-[#8290A5]">
                      يرافقك خلال رحلتك التعليمية ويشاركك المعرفة والخبرة لتتمكن من تطوير مهاراتك بثقة.
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#DCE9FC] bg-white/80 px-5 py-4 text-center shadow-sm">
                    <span className="text-2xl text-[#0043FE]">✦</span>

                    <div>
                      <p className="text-sm font-black text-[#102A56]">
                        تعلّم بإلهام
                      </p>

                      <p className="mt-1 text-xs font-bold text-[#94A3B8]">
                        مع Nexora
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Curriculum */}
        <section
          data-aos="fade-up"
          className="rounded-[30px] border border-white bg-white p-7 shadow-sm md:p-9"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-black tracking-widest text-[#0043FE]">
                COURSE CURRICULUM
              </p>

              <h2 className="text-2xl font-black text-[#102A56]">
                رحلة المنهج التعليمي
              </h2>
            </div>

            <span className="rounded-full bg-[#E6F0FF] px-4 py-2 text-sm font-black text-[#0043FE]">
              {course.lessons} درس
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {curriculum.map((unit, index) => (
              <div
                key={unit.title}
                className="group relative flex gap-4 overflow-hidden rounded-2xl border border-[#E8EEF7] bg-gradient-to-br from-white to-[#F5F8FE] p-5 transition duration-500 hover:-translate-y-2 hover:border-[#A9C9FF] hover:shadow-[0_18px_35px_rgba(0,67,254,0.10)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#CFE0FF] bg-[#EAF2FF] font-black text-[#0043FE] transition group-hover:bg-[#0043FE] group-hover:text-white group-hover:shadow-lg">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-black leading-7 text-[#102A56]">
                    {unit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#8290A5]">
                    {unit.description}
                  </p>

                  <span className="mt-3 inline-block text-xs font-bold text-[#0043FE]">
                    {unit.lessons}
                  </span>
                </div>

                <span className="absolute bottom-0 right-0 h-1 w-0 rounded-full bg-[#0043FE] transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        </section>

        {/* Enrollment Card - Horizontal */}
        <aside
          id="enrollment"
          data-aos="fade-up"
          className="overflow-hidden rounded-[30px] border border-white bg-white shadow-[0_20px_60px_rgba(16,42,86,0.09)]"
        >
          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">

            {/* Dark Animated Header */}
            <div className="relative overflow-hidden bg-[#081A3B] p-7 md:p-9">

              {/* Soft animated glow */}
              <div className="pointer-events-none absolute -left-10 -top-16 h-48 w-48 rounded-full bg-[#0043FE]/30 blur-3xl animate-pulse" />

              {/* Slow orbital ring */}
              <div className="pointer-events-none absolute right-8 top-8 h-28 w-28 rounded-full border border-[#75ADFF]/20 animate-[spin_20s_linear_infinite]">
                <div className="absolute -top-1 left-1/2 h-2.5 w-2.5 rounded-full bg-[#83B8FF] shadow-[0_0_15px_#83B8FF]" />
              </div>

              {/* Small light */}
              <div className="pointer-events-none absolute right-16 top-16 h-16 w-16 rounded-full bg-[#3988FF]/20 blur-xl animate-pulse" />

              <div className="relative z-10">
                <p className="text-xs font-black tracking-widest text-[#A5C9FF]">
                  YOUR NEXT STEP
                </p>

                <h2 className="mt-3 text-2xl font-black text-white">
                  ابدأ التعلّم اليوم
                </h2>

                <p className="mt-2 text-sm leading-7 text-[#B7C9E2]">
                  استثمر في مهاراتك وافتح لنفسك آفاقاً جديدة.
                </p>
              </div>
            </div>

            {/* Enrollment Details */}
            <div className="p-7 md:p-9">
              <div className="flex flex-col justify-between gap-7 xl:flex-row xl:items-center">

                {/* Price */}
                <div>
                  <p className="mb-2 text-sm font-bold text-[#8290A5]">
                    سعر الدورة
                  </p>

                  <div className="flex flex-wrap items-end gap-3">
                    <span className="text-5xl font-black tracking-tight text-[#102A56]">
                      ${course.price}
                    </span>

                    <span className="mb-1 text-lg font-bold text-[#A0AEC0] line-through">
                      ${course.originalPrice}
                    </span>
                  </div>
                </div>

                {/* Course Info */}
                <div className="grid flex-1 grid-cols-2 gap-4 text-sm font-bold text-[#64748B] xl:max-w-xl">
                  <div className="rounded-xl bg-[#F4F7FC] p-3">
                    <span className="block text-xs text-[#8290A5]">
                      مدة الدورة
                    </span>

                    <span className="mt-1 block text-[#102A56]">
                      {course.duration}
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#F4F7FC] p-3">
                    <span className="block text-xs text-[#8290A5]">
                      عدد الدروس
                    </span>

                    <span className="mt-1 block text-[#102A56]">
                      {course.lessons} درس
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#F4F7FC] p-3">
                    <span className="block text-xs text-[#8290A5]">
                      مستوى الدورة
                    </span>

                    <span className="mt-1 block text-[#102A56]">
                      {course.level}
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#F4F7FC] p-3">
                    <span className="block text-xs text-[#8290A5]">
                      تقييم الطلاب
                    </span>

                    <span className="mt-1 block text-[#102A56]">
                      ⭐ {course.rating}
                    </span>
                  </div>
                </div>

                {/* Registration Buttons */}
                <div className="flex flex-col gap-3 xl:min-w-[220px]">

                  <button
                    onClick={handleEnrollment}
                    disabled={isEnrolled}
                    className={`group w-full rounded-2xl px-5 py-4 font-black text-white transition-all duration-300 ${
                      isEnrolled
                        ? 'cursor-default bg-[#159B75] shadow-[0_12px_30px_rgba(21,155,117,0.18)]'
                        : 'bg-[#0043FE] shadow-[0_12px_30px_rgba(0,67,254,0.2)] hover:-translate-y-1 hover:bg-[#0036D1] hover:shadow-[0_16px_35px_rgba(0,67,254,0.3)]'
                    }`}
                  >
                    {isEnrolled ? (
                      <>
                        <span className="ml-2">✓</span>
                        تم تسجيلك في الدورة
                      </>
                    ) : (
                      <>
                        سجّل في الدورة الآن
                        <span className="mr-2 inline-block transition group-hover:-translate-x-1">
                          ←
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={backToCourses}
                    className="w-full rounded-2xl bg-[#F4F7FC] py-4 text-sm font-black text-[#102A56] transition hover:bg-[#E6F0FF] hover:text-[#0043FE]"
                  >
                    ← العودة إلى جميع الدورات
                  </button>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 border-t border-[#E8EEF7] pt-5 text-xs font-bold text-[#8290A5]">
                <span className="text-[#0043FE]">✦</span>
                تعلّم بلا حدود مع Nexora
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Navigation */}
      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-center justify-between gap-5 border-t border-[#DCE5F2] px-5 pt-9 sm:flex-row md:px-10">
        <div>
          <p className="font-black text-[#102A56]">
            رحلتك لا تتوقف هنا.
          </p>

          <p className="mt-1 text-sm text-[#8290A5]">
            اكتشف المزيد من الفرص التعليمية مع Nexora.
          </p>
        </div>

        <button
          onClick={backToCourses}
          className="rounded-full border border-[#CFE0FF] bg-white px-6 py-3 text-sm font-black text-[#0043FE] shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          ← اكتشف المزيد من الدورات
        </button>
      </div>

      {/* Enrollment Success Modal - Outside Page Layout */}
      {showEnrollmentSuccess && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#081A3B]/65 p-5 backdrop-blur-md"
          onClick={() => setShowEnrollmentSuccess(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-md overflow-hidden rounded-[30px] border border-white/60 bg-white p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.25)] animate-[fadeIn_0.3s_ease-out]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#B8D0FF]/50 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-[#B8D0FF]/40 blur-3xl" />

            <div className="relative">
              {/* Success Icon */}
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[26px] bg-gradient-to-br from-[#DDF8ED] to-[#B9EED9] text-4xl shadow-[0_12px_30px_rgba(21,155,117,0.15)]">
                🎉
              </div>

              <span className="mb-3 inline-block rounded-full bg-[#E6F0FF] px-4 py-2 text-[10px] font-black tracking-[0.2em] text-[#0043FE]">
                NEXORA LEARNING EXPERIENCE
              </span>

              <h2 className="mt-3 text-2xl font-black text-[#102A56]">
                أهلاً بك في رحلتك!
              </h2>

              <p className="mt-4 text-sm leading-8 text-[#64748B]">
                تم تسجيلك في دورة
                <span className="mx-1 font-black text-[#0043FE]">
                  {course.title}
                </span>
                بنجاح.
                <br />
                رحلتك التعليمية تبدأ الآن، استعد لاكتساب مهارات جديدة وتطوير مستقبلك.
              </p>

              {/* Course Badge */}
              <div className="mt-6 rounded-2xl border border-[#DCE9FC] bg-[#F4F8FF] px-5 py-4">
                <p className="text-xs font-bold text-[#8290A5]">
                  دورتك أصبحت ضمن قائمة تعلّمك
                </p>

                <p className="mt-2 font-black text-[#102A56]">
                  {course.title}
                </p>
              </div>

              <button
                onClick={() => setShowEnrollmentSuccess(false)}
                className="mt-7 w-full rounded-2xl bg-[#0043FE] px-6 py-4 font-black text-white shadow-[0_12px_30px_rgba(0,67,254,0.22)] transition duration-300 hover:-translate-y-1 hover:bg-[#0036D1] hover:shadow-[0_18px_35px_rgba(0,67,254,0.3)]"
              >
                رائع، لنبدأ رحلتنا!
                <span className="mr-2">←</span>
              </button>

              <p className="mt-4 text-xs font-bold text-[#A0AEC0]">
                LEARN BEYOND LIMITS ✦
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default CourseDetails

