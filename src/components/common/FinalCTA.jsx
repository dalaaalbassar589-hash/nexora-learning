
import { Link } from 'react-router-dom'

function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#050D25] px-5 pb-10 pt-14 md:px-10 md:pb-12 md:pt-16">

      {/* Decorative Background */}
      <div
        data-aos="zoom-in"
        data-aos-duration="1500"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0043FE]/10 blur-[100px]"
      />

      <div className="pointer-events-none absolute right-[8%] top-10 h-24 w-24 rounded-full border border-[#8DB5FF]/10" />
      <div className="pointer-events-none absolute right-[10%] top-12 h-16 w-16 rounded-full border border-[#8DB5FF]/10" />

      <div className="pointer-events-none absolute bottom-12 left-[9%] h-28 w-28 rounded-full border border-[#8DB5FF]/10" />

      {/* Floating Decorative Dots */}
      <div className="pointer-events-none absolute right-[17%] top-1/3 h-2 w-2 rounded-full bg-[#8DB5FF]/60 shadow-[0_0_15px_#0043FE]" />
      <div className="pointer-events-none absolute left-[18%] top-1/3 h-3 w-3 rounded-full bg-[#0043FE]/60 shadow-[0_0_18px_#0043FE]" />
      <div className="pointer-events-none absolute bottom-16 right-[25%] text-xl text-[#8DB5FF]/40">✦</div>
      <div className="pointer-events-none absolute left-[28%] top-16 text-2xl text-[#8DB5FF]/30">✧</div>

      {/* Main Card */}
      <div
        data-aos="zoom-in-up"
        data-aos-duration="1100"
        data-aos-delay="100"
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#16366D] via-[#102A56] to-[#0B1C3C] px-6 py-10 shadow-[0_20px_65px_rgba(0,67,254,0.12),0_8px_25px_rgba(0,0,0,0.2)] md:rounded-[34px] md:px-14 md:py-11"
      >

        {/* Card Glow */}
        <div className="pointer-events-none absolute -right-20 -top-28 h-64 w-64 rounded-full bg-[#0043FE]/25 blur-[85px]" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#0043FE]/20 blur-[85px]" />

        {/* Card Decorations */}
        <div className="pointer-events-none absolute -right-14 top-1/2 h-52 w-52 -translate-y-1/2 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-5 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -left-16 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full border border-white/[0.06]" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">

          <span
            data-aos="fade-down"
            data-aos-delay="300"
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-1.5 text-xs font-semibold text-[#BFD5FF] md:text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#8DB5FF] shadow-[0_0_10px_#8DB5FF]" />
            مستقبلك يبدأ الآن
          </span>

          <h2
            data-aos="fade-up"
            data-aos-delay="400"
            data-aos-duration="1000"
            className="text-2xl font-extrabold leading-[1.55] text-white md:text-3xl lg:text-[36px]"
          >
            خطوتك القادمة نحو
            <span className="block text-[#8DB5FF]">
              مستقبل مختلف تبدأ من هنا.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="550"
            className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/65 md:text-base"
          >
            لا تنتظر الفرصة المناسبة، اصنعها بنفسك.
            ابدأ رحلة تعلّم جديدة واكتسب المهارات التي تقرّبك من أهدافك.
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="700"
            data-aos-duration="1000"
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >

            <Link
              to="/courses"
              className="group inline-flex items-center gap-3 rounded-xl bg-[#0043FE] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_25px_rgba(0,67,254,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:shadow-[0_12px_30px_rgba(0,67,254,0.4)]"
            >
              ابدأ رحلة التعلّم
              <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
            </Link>

            <Link
              to="/about"
              className="rounded-xl border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
            >
              تعرّف علينا
            </Link>

          </div>
        </div>

        {/* Bottom Light */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#8DB5FF]/60 to-transparent" />

      </div>
    </section>
  )
}

export default FinalCTA


