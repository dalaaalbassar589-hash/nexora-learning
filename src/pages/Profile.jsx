
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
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

function Profile() {
  const [enrolledIds, setEnrolledIds] = useState([])
  const [courseToCancel, setCourseToCancel] = useState(null)

  useEffect(() => {
    try {
      const savedEnrollments = JSON.parse(
        localStorage.getItem('nexora-enrollments') || '[]'
      )

      setEnrolledIds(
        Array.isArray(savedEnrollments)
          ? savedEnrollments.map(Number)
          : []
      )
    } catch {
      setEnrolledIds([])
    }
  }, [])

  const enrolledCourses = courses.filter((course) =>
    enrolledIds.includes(Number(course.id))
  )

  const handleCancelEnrollment = () => {
    if (!courseToCancel) return

    const updatedEnrollments = enrolledIds.filter(
      (id) => Number(id) !== Number(courseToCancel.id)
    )

    try {
      localStorage.setItem(
        'nexora-enrollments',
        JSON.stringify(updatedEnrollments)
      )

      setEnrolledIds(updatedEnrollments)
      setCourseToCancel(null)
    } catch {
      alert('حدث خطأ أثناء إلغاء التسجيل. حاول مرة أخرى.')
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F6FA] text-[#102A56]">

      {/* PROFILE HERO */}
      <section className="relative overflow-hidden px-5 pb-16 pt-16 md:px-10 md:pb-20 md:pt-24">

        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#B8D0FF]/40 blur-3xl" />
        <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-[#DCE8FF]/70 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <div className="flex flex-col items-center justify-between gap-8 rounded-[32px] border border-white bg-white/75 p-7 shadow-[0_20px_60px_rgba(16,42,86,0.06)] backdrop-blur-xl md:flex-row md:p-12">

            <div className="text-center md:text-right" data-aos="fade-up">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F0FF] px-4 py-2 text-xs font-black tracking-wider text-[#0043FE]">
                <span className="h-2 w-2 rounded-full bg-[#0043FE]" />
                STUDENT SPACE
              </span>

              <h1 className="mt-5 text-3xl font-black md:text-5xl">
                ملفك الشخصي
                <span className="text-[#0043FE]"> في Nexora.</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm font-medium leading-8 text-[#8291A8] md:text-base">
                مساحتك لمتابعة رحلتك التعليمية والعودة إلى الدورات التي اخترت أن تبدأ بها.
              </p>
            </div>

            <div
              className="flex h-28 w-28 shrink-0 items-center justify-center rounded-[30px] border border-[#DCE8FF] bg-gradient-to-br from-white to-[#E6F0FF] shadow-[0_15px_40px_rgba(0,67,254,0.12)] md:h-36 md:w-36"
              data-aos="zoom-in"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="65"
                height="65"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0043FE"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
              </svg>
            </div>

          </div>
        </div>
      </section>

      {/* ENROLLMENT SUMMARY */}
      <section className="px-5 pb-8 md:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-5 sm:grid-cols-2">

            <div
              className="rounded-[26px] border border-[#E6ECF5] bg-white p-7 shadow-[0_12px_35px_rgba(16,42,86,0.035)]"
              data-aos="fade-up"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#8291A8]">
                    الدورات المسجّل فيها
                  </p>
                  <p className="mt-3 text-4xl font-black text-[#0043FE]">
                    {enrolledCourses.length}
                  </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F0FF] text-2xl text-[#0043FE]">
                  ◈
                </div>
              </div>
            </div>

            <div
              className="rounded-[26px] border border-[#E6ECF5] bg-white p-7 shadow-[0_12px_35px_rgba(16,42,86,0.035)]"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#8291A8]">
                    مجالاتك التعليمية
                  </p>
                  <p className="mt-3 text-4xl font-black text-[#0043FE]">
                    {new Set(enrolledCourses.map((course) => course.category)).size}
                  </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F0FF] text-2xl text-[#0043FE]">
                  ✧
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ENROLLED COURSES */}
      <section className="px-5 pb-24 pt-10 md:px-10 md:pb-32">

        <div className="mx-auto max-w-7xl">

          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div data-aos="fade-up">
              <span className="text-xs font-black tracking-[0.2em] text-[#0043FE]">
                YOUR LEARNING JOURNEY
              </span>

              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                دوراتك التعليمية.
              </h2>

              <p className="mt-3 text-sm font-medium text-[#8291A8]">
                كل خطوة تبدأ باختيار، وهنا تجد الدورات التي انضممت إليها.
              </p>
            </div>

            <Link
              to="/courses"
              className="inline-flex w-fit items-center gap-3 rounded-xl bg-[#0043FE] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,67,254,0.16)] transition duration-300 hover:-translate-y-1 hover:bg-[#102A56]"
            >
              اكتشف دورات جديدة
              <span>←</span>
            </Link>

          </div>

          {enrolledCourses.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

              {enrolledCourses.map((course, index) => (
                <article
                  key={course.id}
                  className="group overflow-hidden rounded-[26px] border border-[#E6ECF5] bg-white shadow-[0_12px_35px_rgba(16,42,86,0.045)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(0,67,254,0.10)]"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >

                  <div className="relative h-52 overflow-hidden bg-[#E6F0FF]">
                    <img
                      src={courseImages[course.image]}
                      alt={course.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <span className="absolute right-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-xs font-black text-[#0043FE] shadow-sm backdrop-blur">
                      مسجّل فيها
                    </span>
                  </div>

                  <div className="p-6">

                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-lg bg-[#E6F0FF] px-3 py-1.5 text-xs font-bold text-[#0043FE]">
                        {course.category}
                      </span>

                      <span className="text-xs font-bold text-[#A0AEC3]">
                        ★ {course.rating}
                      </span>
                    </div>

                    <h3 className="mt-5 min-h-[56px] text-lg font-black leading-7 text-[#102A56]">
                      {course.title}
                    </h3>

                    <p className="mt-3 text-sm font-medium text-[#8291A8]">
                      المدرب: {course.instructor}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#EEF1F6] pt-5 text-xs font-bold text-[#8291A8]">
                      <span>{course.duration}</span>
                      <span>{course.lessons} درس</span>
                    </div>

                    <div className="mt-6 flex gap-3">
                      <Link
                        to={`/courses/${course.id}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE8FF] bg-[#F4F8FF] px-3 py-3.5 text-sm font-black text-[#0043FE] transition duration-300 hover:border-[#0043FE] hover:bg-[#0043FE] hover:text-white"
                      >
                        متابعة الدورة
                        <span>←</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => setCourseToCancel(course)}
                        className="flex items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-3.5 text-sm font-bold text-red-500 transition duration-300 hover:border-red-500 hover:bg-red-500 hover:text-white"
                        aria-label={`إلغاء التسجيل في ${course.title}`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 6h18" />
                          <path d="M8 6V4h8v2" />
                          <path d="m19 6-1 14H6L5 6" />
                          <path d="M10 11v5M14 11v5" />
                        </svg>
                        إلغاء
                      </button>
                    </div>

                  </div>
                </article>
              ))}

            </div>
          ) : (
            <div
              className="rounded-[30px] border border-dashed border-[#B8D0FF] bg-white/80 px-6 py-16 text-center"
              data-aos="fade-up"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[26px] bg-[#E6F0FF] text-4xl text-[#0043FE]">
                ◈
              </div>

              <h3 className="mt-7 text-2xl font-black">
                رحلتك التعليمية بانتظارك!
              </h3>

              <p className="mx-auto mt-4 max-w-md text-sm font-medium leading-8 text-[#8291A8]">
                لم تسجّل في أي دورة حتى الآن. اكتشف المجالات المتاحة واختر الدورة التي تناسب طموحك.
              </p>

              <Link
                to="/courses"
                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#0043FE] px-7 py-3.5 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#102A56]"
              >
                تصفح الدورات
                <span>←</span>
              </Link>
            </div>
          )}

        </div>
      </section>

      {/* CANCEL ENROLLMENT MODAL */}
      {courseToCancel && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#102A56]/45 px-5 py-8 backdrop-blur-sm"
          onClick={() => setCourseToCancel(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-modal-title"
            className="w-full max-w-md rounded-[30px] border border-white/80 bg-white p-7 text-center shadow-[0_25px_80px_rgba(16,42,86,0.22)] sm:p-9"
            data-aos="zoom-in"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="m19 6-1 14H6L5 6" />
                <path d="M10 11v5M14 11v5" />
              </svg>
            </div>

            <h3
              id="cancel-modal-title"
              className="mt-6 text-2xl font-black text-[#102A56]"
            >
              إلغاء التسجيل؟
            </h3>

            <p className="mt-4 text-sm font-medium leading-8 text-[#8291A8]">
              هل أنت متأكد من رغبتك في إلغاء التسجيل في دورة
              <span className="font-black text-[#102A56]">
                {' '}{courseToCancel.title}
              </span>
              ؟
            </p>

            <p className="mt-2 text-xs font-medium text-[#A0AEC3]">
              يمكنك التسجيل فيها مجدداً في أي وقت.
            </p>

            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={handleCancelEnrollment}
                className="flex-1 rounded-xl bg-red-500 px-4 py-3.5 text-sm font-black text-white shadow-[0_8px_20px_rgba(239,68,68,0.18)] transition duration-300 hover:-translate-y-1 hover:bg-red-600"
              >
                نعم، إلغاء التسجيل
              </button>

              <button
                type="button"
                onClick={() => setCourseToCancel(null)}
                className="flex-1 rounded-xl border border-[#DCE8FF] bg-[#F4F8FF] px-4 py-3.5 text-sm font-black text-[#0043FE] transition duration-300 hover:bg-[#E6F0FF]"
              >
                تراجع
              </button>
            </div>
          </div>
        </div>
      )}

    </main>
  )
}

export default Profile