
import { Link } from 'react-router-dom'
import courses from '../../data/courses'

import uiuxCover from '../../assets/images/courses/course-uiux.png'
import reactCover from '../../assets/images/courses/course-react.png'
import marketingCover from '../../assets/images/courses/course-marketing.png'

const coverDesigns = {
  uiux: {
    image: uiuxCover,
    label: 'DESIGN STUDIO',
  },
  react: {
    image: reactCover,
    label: 'DEVELOPMENT LAB',
  },
  marketing: {
    image: marketingCover,
    label: 'CREATIVE THINKING',
  },
}

function FeaturedCourses() {
  const featuredCourses = courses.slice(0, 3)

  return (
    <section
      id="featured-courses"
      className="relative z-0 overflow-hidden bg-white px-6 py-24 md:px-10 lg:px-16"
    >

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#E6F0FF]/70 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-blue-100/50 blur-[110px]" />

      <div className="relative mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

          <div className="max-w-[650px]">
            <div
              data-aos="fade-down"
              data-aos-duration="700"
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#0043FE]/10 bg-[#E6F0FF]/70 px-4 py-2"
            >
              <span className="h-2 w-2 rounded-full bg-[#0043FE]" />
              <span className="text-sm font-bold text-[#0043FE]">
                تعلّم مهارات تصنع مستقبلك
              </span>
            </div>

            <h2
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-duration="900"
              className="text-4xl font-extrabold leading-tight text-[#102A56] md:text-5xl"
            >
              اكتشف دوراتنا
              <span className="relative mx-2 inline-block text-[#0043FE]">
                المميزة
                <span className="absolute -bottom-1 right-0 h-1.5 w-full rounded-full bg-[#0043FE]/15" />
              </span>
            </h2>

            <p
              data-aos="fade-up"
              data-aos-delay="200"
              data-aos-duration="900"
              className="mt-5 max-w-[560px] text-lg leading-[1.9] text-[#64748B]"
            >
              محتوى تعليمي صُمّم ليمنحك المعرفة والمهارات التي تحتاجها،
              ويقودك بخطوات واثقة نحو أهدافك.
            </p>
          </div>

          <Link
            data-aos="fade-left"
            data-aos-delay="300"
            data-aos-duration="900"
            to="/courses"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full border border-[#0043FE]/15 bg-white px-6 py-3.5 font-bold text-[#0043FE] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0043FE] hover:bg-[#0043FE] hover:text-white hover:shadow-[0_12px_30px_rgba(0,67,254,0.18)]"
          >
            استكشف جميع الدورات
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
          </Link>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">

          {featuredCourses.map((course, index) => {
            const design = coverDesigns[course.image] || coverDesigns.uiux

            return (
              <article
                key={course.id}
                data-aos={index === 1 ? 'fade-up' : index === 0 ? 'fade-right' : 'fade-left'}
                data-aos-delay={index * 150}
                data-aos-duration="1000"
                data-aos-once="true"
                className="group relative overflow-hidden rounded-[28px] border border-[#E8EDF6] bg-white shadow-[0_10px_40px_rgba(16,42,86,0.06)] transition-all duration-500 hover:-translate-y-3 hover:border-[#0043FE]/20 hover:shadow-[0_24px_60px_rgba(16,42,86,0.13)]"
              >

                {/* Course Cover */}
                <div className="relative h-[240px] overflow-hidden bg-[#E6F0FF]">

                  <img
                    src={design.image}
                    alt={course.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A56]/55 via-transparent to-[#102A56]/10" />

                  {/* Course Badge */}
                  <span className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#0043FE] shadow-lg">
                    {course.badge}
                  </span>

                  {/* Design Label */}
                  <div className="absolute bottom-6 left-6 rounded-full border border-white/40 bg-white/20 px-4 py-2 text-[10px] font-extrabold tracking-[2px] text-white backdrop-blur-md">
                    {design.label}
                  </div>

                  {/* Cover Number */}
                  <span className="absolute bottom-5 right-6 text-sm font-bold tracking-[3px] text-white/80">
                    0{index + 1} / NEXORA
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
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6F0FF] text-lg font-extrabold text-[#0043FE]">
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
                      <p className="text-xs text-[#94A3B8]">سعر الدورة</p>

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
            )
          })}

        </div>

        {/* Bottom Note */}
        <div
          data-aos="fade-up"
          data-aos-delay="300"
          data-aos-duration="800"
          className="mt-12 flex items-center justify-center gap-3 text-sm font-medium text-[#94A3B8]"
        >
          <span className="h-px w-12 bg-[#DCE5F3]" />
          <span>رحلتك التعليمية تبدأ من هنا</span>
          <span className="h-px w-12 bg-[#DCE5F3]" />
        </div>

      </div>
    </section>
  )
}

export default FeaturedCourses

