
import { Link } from 'react-router-dom'
import nexoraIcon from '../../assets/images/nexora-icon.png'

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F4F6FA]">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#E6F0FF] blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-[380px] w-[380px] rounded-full bg-blue-100/70 blur-[110px]" />

      <div className="mx-auto grid min-h-[680px] max-w-[1440px] items-center gap-16 px-6 pb-20 pt-6 md:px-10 md:pt-8 lg:grid-cols-2 lg:px-16">
        {/* Text Content */}
        <div className="relative z-10 text-right">

          <div
            data-aos="fade-down"
            data-aos-duration="700"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#0043FE]/10 bg-white/70 px-4 py-2 shadow-sm backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#0043FE] shadow-[0_0_10px_#0043FE]" />
            <span className="text-sm font-bold text-[#102A56]">
              مستقبلك يبدأ بخطوة
            </span>
          </div>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="900"
            className="max-w-[650px] text-5xl font-extrabold leading-[1.4] tracking-tight text-[#102A56] md:text-6xl lg:text-[68px]"
          >
            تعلّم اليوم،
            <br />
            واصنع
            <span className="relative mx-3 inline-block text-[#0043FE]">
              مستقبلك
              <span className="absolute -bottom-1 right-0 h-[7px] w-full rounded-full bg-[#0043FE]/15" />
            </span>
            <br />
            بلا حدود.
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="900"
            className="mt-7 max-w-[540px] text-lg leading-[2] text-[#64748B] md:text-xl"
          >
            اكتشف عالماً من المعرفة والمهارات، واختر الدورات التي
            تقرّبك من أهدافك. رحلتك نحو نسخة أفضل من نفسك تبدأ هنا.
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-duration="900"
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/courses"
              className="group inline-flex items-center gap-4 rounded-full bg-[#0043FE] px-8 py-4 font-bold text-white shadow-[0_12px_30px_rgba(0,67,254,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#102A56] hover:shadow-[0_16px_35px_rgba(16,42,86,0.2)]"
            >
              استكشف الدورات
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#102A56]/10 bg-white/70 px-8 py-4 font-bold text-[#102A56] backdrop-blur-md transition-all duration-300 hover:border-[#0043FE]/30 hover:bg-[#E6F0FF]"
            >
              اكتشف Nexora
              <span className="text-[#0043FE]">↗</span>
            </Link>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="400"
            data-aos-duration="900"
            className="mt-12 flex items-center gap-4"
          >
            <div className="flex -space-x-3 space-x-reverse">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#F4F6FA] bg-[#DCE9FF] text-sm">✦</div>
              <div className="-translate-x-1 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#F4F6FA] bg-[#BBD3FF] text-sm">✧</div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#F4F6FA] bg-[#E2E9F5] text-sm">✦</div>
            </div>

            <p className="text-sm font-medium text-[#64748B]">
              <span className="font-bold text-[#102A56]">معرفة بلا حدود</span>
              <br />
              تعلّم بالوتيرة التي تناسبك
            </p>
          </div>
        </div>

        {/* Visual Composition */}
        <div
          data-aos="fade-left"
          data-aos-duration="1100"
          data-aos-delay="200"
          className="relative mx-auto flex h-[480px] w-full max-w-[570px] items-center justify-center md:h-[560px]"
        >

          {/* Animated Orbit Rings */}

          {/* Outer Orbit */}
          <div className="pointer-events-none absolute h-[500px] w-[500px] rounded-full border border-dashed border-[#0043FE]/15 animate-[spin_32s_linear_infinite] motion-reduce:animate-none">

            <div className="absolute left-1/2 top-0 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-md bg-[#0043FE] shadow-[0_0_20px_rgba(0,67,254,0.3)] animate-[spin_8s_linear_infinite]" />

            <div className="absolute bottom-[12%] right-[12%] h-3 w-3 rounded-full bg-[#0043FE] shadow-[0_0_15px_rgba(0,67,254,0.5)]" />

            <div className="absolute bottom-[18%] left-[8%] text-2xl text-[#0043FE]/60">
              ✦
            </div>
          </div>

          {/* Inner Orbit */}
          <div className="pointer-events-none absolute h-[450px] w-[450px] rounded-full border border-[#0043FE]/10 animate-[spin_24s_linear_infinite_reverse] motion-reduce:animate-none">

            <div className="absolute right-[8%] top-[15%] h-4 w-4 rotate-45 rounded-sm border-2 border-[#0043FE]/60 animate-[spin_10s_linear_infinite]" />

            <div className="absolute bottom-[8%] left-[30%] text-3xl text-[#0043FE]/50">
              ✧
            </div>

            <div className="absolute left-0 top-1/2 h-3 w-3 rounded-full bg-[#102A56]/50" />
          </div>

          {/* Main Orb */}
          <div className="absolute h-[330px] w-[330px] rounded-full border border-[#0043FE]/10 bg-gradient-to-br from-white via-[#E6F0FF] to-[#C9DCFF] shadow-[inset_-20px_-20px_60px_rgba(0,67,254,0.08),0_30px_90px_rgba(0,67,254,0.12)] md:h-[420px] md:w-[420px]">
            <div className="absolute inset-8 rounded-full border border-white/80" />
            <div className="absolute inset-16 rounded-full border border-[#0043FE]/10" />

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <img
                src={nexoraIcon}
                alt="Nexora Logo"
                className="h-48 w-48 object-contain drop-shadow-[0_12px_20px_rgba(0,67,254,0.18)]"
              />
              <span className="-translate-y-8 mt-0 text-3xl font-extrabold tracking-tight text-[#102A56]">
                Nexora
              </span>
              <span className="  -translate-y-6 mt-0 text-[10px] font-bold tracking-[3px] text-[#0043FE]">
                LEARN BEYOND LIMITS
              </span>
            </div>
          </div>

          {/* Floating Card: Learning */}
          <div
            data-aos="fade-down"
            data-aos-delay="700"
            data-aos-duration="900"
            className="absolute right-0 top-[55px] rounded-2xl border border-white/90 bg-white/85 p-4 shadow-[0_15px_45px_rgba(16,42,86,0.12)] backdrop-blur-xl md:right-[-5px]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F0FF] text-xl text-[#0043FE]">
                ✦
              </div>
              <div>
                <p className="text-xs font-medium text-[#64748B]">ابدأ رحلتك</p>
                <p className="mt-1 text-sm font-extrabold text-[#102A56]">تعلّم مهارة جديدة</p>
              </div>
            </div>
          </div>

          {/* Floating Card: Progress */}
          <div
            data-aos="fade-up"
            data-aos-delay="900"
            data-aos-duration="900"
            className="absolute bottom-[65px] left-0 rounded-2xl border border-white/90 bg-white/85 p-4 shadow-[0_15px_45px_rgba(16,42,86,0.12)] backdrop-blur-xl md:left-[-5px]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0043FE] text-xl text-white">
                ✓
              </div>
              <div>
                <p className="text-xs font-medium text-[#64748B]">خطوة نحو هدفك</p>
                <p className="mt-1 text-sm font-extrabold text-[#102A56]">المعرفة تصنع الفرق</p>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute left-[12%] top-[15%] h-4 w-4 rounded-full bg-[#0043FE] shadow-[0_0_25px_rgba(0,67,254,0.5)]" />
          <div className="absolute bottom-[18%] right-[12%] h-3 w-3 rounded-full bg-[#102A56]/50" />
          <div className="absolute right-[8%] top-[35%] text-3xl text-[#0043FE]/50">✧</div>
          <div className="absolute bottom-[12%] left-[22%] text-4xl text-[#0043FE]/40">✳</div>
        </div>
      </div>
    </section>
  )
}

export default Hero
