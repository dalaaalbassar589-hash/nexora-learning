
import { Link } from 'react-router-dom'

const graduates = [
  {
    name: 'ليان محمود',
    initials: 'لم',
    field: 'UI/UX Design',
    score: '98',
    label: 'امتياز',
    quote: 'التجربة ساعدتني أحوّل شغفي بالتصميم لمهارة حقيقية ومشاريع أفتخر فيها.',
    featured: true,
  },
  {
    name: 'عمر يوسف',
    initials: 'ع',
    field: 'React Development',
    score: '96',
    label: 'متفوق',
  },
  {
    name: 'سارة أحمد',
    initials: 'س',
    field: 'Digital Marketing',
    score: '95',
    label: 'متفوقة',
  },
]

function StudentSuccess() {
  return (
    <section
      className="relative overflow-hidden scroll-mt-15 bg-[linear-gradient(to_bottom,#F4F6FA_0%,#F4F6FA_68%,#DCE6F5_78%,#102A56_91%,#050D25_100%)] px-5 md:px-10 -mt-10 pt-4 pb-16 md:-mt-14 md:pt-6 md:pb-20 lg:px-16"
      id="student-success"
    >
      {/* Background Atmosphere */}
      <div className="pointer-events-none absolute -right-32 top-10 h-64 w-64 rounded-full bg-[#0043FE]/[0.06] blur-[90px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-[#8DB7FF]/[0.10] blur-[90px]" />

      <div className="relative mx-auto max-w-[1280px]">

        {/* Section Heading */}
        <div
          data-aos="fade-up"
          data-aos-duration="1000"
          className="mb-9 mt-10 flex flex-col items-center justify-between gap-4 text-center md:mb-10 md:mt-14 md:flex-row md:text-right"
        >

          <div>
            <span
              data-aos="fade-down"
              data-aos-delay="100"
              className="inline-flex items-center gap-2 rounded-full border border-[#0043FE]/10 bg-white px-4 py-2 text-[10px] font-extrabold tracking-[0.16em] text-[#0043FE]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0043FE]" />
              SUCCESS STORIES
            </span>

            <h2 className="mt-4 text-3xl font-black text-[#102A56] md:text-4xl">
              نجاحهم هو <span className="text-[#0043FE]">قصتنا.</span>
            </h2>

            <p className="mt-2 text-sm text-[#64748B] md:text-base">
              خطوات تعلّم تحوّلت إلى إنجازات تستحق الفخر.
            </p>
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="250"
            className="hidden items-center gap-2 rounded-full border border-[#0043FE]/10 bg-white px-4 py-2.5 text-xs font-bold text-[#102A56] shadow-sm md:flex"
          >
            <span className="text-lg text-[#0043FE]">✦</span>
            قصص ملهمة من مجتمع Nexora
          </div>
        </div>

        {/* Graduates Grid */}
        <div className="grid gap-4 lg:grid-cols-3">

          {/* Featured Graduate */}
          <article
            data-aos="fade-up"
            data-aos-duration="1100"
            data-aos-delay="100"
            className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-[#102A56] p-6 text-white shadow-[0_16px_40px_rgba(16,42,86,0.15)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(16,42,86,0.20)] lg:col-span-2"
          >

            <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute -left-8 -top-12 h-48 w-48 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[#0043FE]/25 blur-[75px]" />

            <div className="relative z-10 flex h-full flex-col">

              <div className="flex items-center justify-between">
                <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[9px] font-extrabold tracking-wider text-[#B8D5FF]">
                  FEATURED GRADUATE
                </span>

                <span className="text-xl text-[#8DB7FF]">✦</span>
              </div>

              <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">

                {/* Avatar */}
                <div
                  data-aos="zoom-in"
                  data-aos-delay="300"
                  className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[24px] border border-white/20 bg-white/10 text-2xl font-black text-[#B8D5FF] shadow-[0_8px_25px_rgba(0,0,0,0.12)] backdrop-blur-xl"
                >
                  {graduates[0].initials}
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-black">
                    {graduates[0].name}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-white/55">
                    {graduates[0].field}
                  </p>

                  <span className="mt-3 inline-flex rounded-full bg-[#0043FE]/25 px-3 py-1 text-[10px] font-bold text-[#B8D5FF]">
                    {graduates[0].label}
                  </span>
                </div>

                {/* Score */}
                <div
                  data-aos="zoom-in"
                  data-aos-delay="400"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3"
                >
                  <div>
                    <span className="block text-[9px] font-bold text-white/45">
                      FINAL SCORE
                    </span>
                    <span className="text-4xl font-black text-[#8DB7FF]">
                      {graduates[0].score}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-white/50">/100</span>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <span className="text-2xl leading-none text-[#8DB7FF]">“</span>
                <p className="mt-1 text-sm leading-7 text-white/75">
                  {graduates[0].quote}
                </p>
              </div>

            </div>
          </article>

          {/* Other Graduates */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">

            {graduates.slice(1).map((graduate, index) => (
              <article
                key={graduate.name}
                data-aos={index === 0 ? 'fade-left' : 'fade-right'}
                data-aos-duration="950"
                data-aos-delay={250 + index * 180}
                className="group relative flex min-h-[150px] items-center gap-4 overflow-hidden rounded-[24px] border border-white/90 bg-white p-5 shadow-[0_12px_30px_rgba(16,42,86,0.08),0_4px_10px_rgba(16,42,86,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(16,42,86,0.13)]"
              >

                <span className="absolute -left-4 -top-8 text-8xl font-black text-[#102A56]/[0.035]">
                  0{index + 2}
                </span>

                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E6F0FF] text-lg font-black text-[#0043FE] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                  {graduate.initials}
                </div>

                <div className="relative min-w-0 flex-1">
                  <h3 className="font-black text-[#102A56]">
                    {graduate.name}
                  </h3>

                  <p className="mt-1 truncate text-[11px] text-[#64748B]">
                    {graduate.field}
                  </p>

                  <span className="mt-2 inline-flex rounded-full bg-[#E6F0FF] px-2.5 py-1 text-[9px] font-bold text-[#0043FE]">
                    {graduate.label}
                  </span>
                </div>

                <div className="relative text-center">
                  <span className="block text-2xl font-black text-[#0043FE]">
                    {graduate.score}
                  </span>
                  <span className="text-[9px] font-bold text-[#94A3B8]">
                    /100
                  </span>
                </div>

              </article>
            ))}

          </div>
        </div>

        {/* Bottom Achievement Strip */}
        <div
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="250"
          className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#0043FE]/10 bg-white/80 px-5 py-4 shadow-[0_8px_25px_rgba(16,42,86,0.04)] sm:flex-row"
        >

          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F0FF] text-lg text-[#0043FE]">
              ✧
            </span>

            <p className="text-xs font-bold text-[#102A56] md:text-sm">
              كل إنجاز يبدأ بخطوة تعلّم.
            </p>
          </div>

          <Link
            to="/courses"
            className="flex items-center gap-2 text-xs font-extrabold text-[#0043FE] transition-all hover:gap-3"
          >
            ابدأ قصتك مع Nexora
            <span className="text-base">←</span>
          </Link>

        </div>

      </div>
    </section>
  )
}

export default StudentSuccess

