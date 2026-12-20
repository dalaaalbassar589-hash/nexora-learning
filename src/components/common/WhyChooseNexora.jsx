
import { Link } from 'react-router-dom'

const features = [
  {
    number: '02',
    tag: 'FLEXIBLE LEARNING',
    title: 'تعلّم بمرونة',
    description:
      'وقتك ملكك! تعلّم بالسرعة التي تناسبك، وارجع للدروس بأي وقت ومن أي مكان.',
    icon: '◷',
    className: 'bg-[#E6F0FF]',
    dark: false,
  },
  {
    number: '03',
    tag: 'EXPERT MENTORS',
    title: 'مدربون خبراء',
    description:
      'تعلّم من خبراء بيشاركوك خبراتهم العملية، وبيختصروا عليك طريق اكتساب المهارة.',
    icon: '✧',
    className: 'bg-white',
    dark: false,
  },
  {
    number: '04',
    tag: 'CONTINUOUS GROWTH',
    title: 'تقدّم مستمر',
    description:
      'تابع رحلتك التعليمية، احتفل بكل إنجاز، وخطوة وراء خطوة قرّب من أهدافك.',
    icon: '↗',
    className: 'bg-[#102A56]',
    dark: true,
  },
  {
    number: '05',
    tag: 'EXPLORE YOUR PATH',
    title: 'مجالات متنوعة',
    description:
      'اكتشف عوالم التصميم والبرمجة والتسويق والتقنية، واختار المجال الأقرب لطموحك.',
    icon: '✳',
    className: 'bg-[#E6F0FF]',
    dark: false,
  },
]

function WhyChooseNexora() {
  return (
    <section
      id="why-nexora"
      className="relative overflow-hidden scroll-mt-20 bg-[#F4F6FA] px-5 pb-24 pt-10 md:px-10 md:pb-28 md:pt-14 lg:px-16"
    >
      {/* Subtle Tech Atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Delicate Dot Pattern */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'radial-gradient(circle, #0043FE 1px, transparent 1.5px)',
            backgroundSize: '46px 46px',
            maskImage:
              'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)',
          }}
        />

        {/* Ambient Blue Glows */}
        <div className="absolute -right-32 top-[18%] h-72 w-72 rounded-full bg-[#0043FE]/[0.07] blur-[100px]" />

        <div className="absolute -left-32 top-[55%] h-80 w-80 rounded-full bg-[#8DB7FF]/[0.13] blur-[110px]" />

        <div className="absolute right-[48%] bottom-[5%] h-48 w-48 rounded-full bg-[#0043FE]/[0.04] blur-[90px]" />

        {/* Tiny Decorative Sparkles */}
        <span className="absolute right-[12%] top-[25%] text-sm text-[#0043FE]/30">
          ✦
        </span>

        <span className="absolute left-[13%] top-[62%] text-xs text-[#0043FE]/25">
          ✧
        </span>

        <span className="absolute right-[42%] bottom-[12%] text-xs text-[#0043FE]/25">
          ✦
        </span>
      </div>

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#0043FE]/[0.045] blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-96 w-96 rounded-full bg-[#0043FE]/[0.05] blur-[110px]" />

      <div className="relative mx-auto max-w-[1280px]">

        {/* Heading */}
        <div
          data-aos="fade-up"
          data-aos-duration="1000"
          className="mb-12 text-center md:mb-14"
        >
          <span
            data-aos="fade-down"
            data-aos-delay="100"
            className="inline-flex items-center gap-2 rounded-full border border-[#0043FE]/10 bg-white px-5 py-2 text-[11px] font-extrabold tracking-[0.18em] text-[#0043FE] shadow-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#0043FE]" />
            THE NEXORA EXPERIENCE
          </span>

          <h2 className="mt-6 text-4xl font-black leading-[1.4] text-[#102A56] md:text-5xl lg:text-6xl">
            مش مجرد دورات...
            <span className="block text-[#0043FE]">
              تجربة تصنع مستقبلك.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#64748B] md:text-lg">
            لأن طموحك بيستحق أكثر من مجرد محتوى تعليمي،
            صممنا تجربة متكاملة تساعدك تتعلم، تطبّق، وتتطور.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

          {/* Main Feature */}
          <article
            data-aos="fade-up"
            data-aos-duration="1100"
            data-aos-delay="100"
            className="group relative min-h-[410px] overflow-hidden rounded-[30px] border border-white/10 bg-[#102A56] p-7 text-white shadow-[0_20px_50px_rgba(16,42,86,0.16),0_6px_14px_rgba(16,42,86,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_65px_rgba(16,42,86,0.23)] md:col-span-2 md:p-8 lg:col-span-2 lg:row-span-2 lg:p-10"
          >

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute -left-10 -top-10 h-60 w-60 rounded-full border border-white/[0.08]" />
            <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#0043FE]/25 blur-[90px]" />

            <div className="relative z-10 flex h-full flex-col">

              <div className="flex items-center justify-between">
                <span className="rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-[10px] font-extrabold tracking-[0.18em] text-[#AFC9FF]">
                  01 — PRACTICAL LEARNING
                </span>

                <span
                  dir="ltr"
                  className="text-base font-black tracking-wider text-[#8DB7FF]/65 md:text-lg"
                >
                  01 / 05
                </span>
              </div>

              <div className="mt-8">
                <span className="text-sm font-bold tracking-wider text-[#8DB7FF]">
                  LEARN. CREATE. ACHIEVE.
                </span>

                <h3 className="mt-3 max-w-lg text-3xl font-black leading-[1.5] md:text-4xl lg:text-5xl">
                  من المعرفة
                  <span className="block text-[#8DB7FF]">
                    إلى التطبيق.
                  </span>
                </h3>

                <p className="mt-4 max-w-md text-sm leading-8 text-white/65 md:text-base">
                  ما منكتفي بالمعلومات النظرية، منساعدك تبني مهارات
                  ومشاريع حقيقية تقدر تعرضها بثقة وتبدأ فيها مستقبلك المهني.
                </p>
              </div>

              {/* Learning Visual */}
              <div className="relative mt-7 flex min-h-[110px] flex-1 items-center justify-center">

                <div className="absolute h-32 w-32 rounded-full border border-dashed border-[#8DB7FF]/30 transition-transform duration-1000 group-hover:rotate-45" />

                <div className="absolute h-24 w-24 rounded-full border border-[#8DB7FF]/20" />

                <div className="absolute h-20 w-20 rounded-full bg-[#0043FE]/30 blur-xl" />

                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl text-[#B8D5FF] shadow-[0_0_35px_rgba(77,156,255,0.2)] backdrop-blur-xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  ✳
                </div>

                <span className="absolute left-[22%] top-2 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.08] text-lg text-[#8DB7FF]">
                  &lt;/&gt;
                </span>

                <span className="absolute right-[22%] bottom-1 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.08] text-lg text-[#8DB7FF]">
                  ✧
                </span>

                <span className="absolute right-[13%] top-3 h-2 w-2 rounded-full bg-[#8DB7FF] shadow-[0_0_15px_#8DB7FF]" />

                <span className="absolute bottom-3 left-[13%] h-2 w-2 rounded-full bg-white/70" />
              </div>

              {/* Real CTA */}
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-[9px] font-bold text-white/50 md:text-[10px]">
                  YOUR IDEAS DESERVE TO BECOME REALITY
                </span>

                <Link
                  to="/courses"
                  aria-label="استكشف الدورات"
                  className="flex items-center gap-2 rounded-full bg-[#0043FE] px-4 py-2.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-x-1 hover:bg-[#245FEF] hover:shadow-[0_8px_25px_rgba(0,67,254,0.35)]"
                >
                  استكشف الدورات
                  <span className="text-base">←</span>
                </Link>
              </div>

            </div>
          </article>

          {/* Four Supporting Features */}
          {features.map((feature, index) => (
            <article
              key={feature.number}
              data-aos={index % 2 === 0 ? 'fade-left' : 'fade-right'}
              data-aos-duration="900"
              data-aos-delay={200 + index * 130}
              className={`group relative min-h-[205px] overflow-hidden rounded-[26px] border border-white/80 p-6 shadow-[0_16px_35px_rgba(16,42,86,0.09),0_5px_12px_rgba(16,42,86,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_45px_rgba(16,42,86,0.14),0_10px_18px_rgba(16,42,86,0.07)] md:p-7 ${feature.className}`}
            >

              <span className={`absolute -left-3 -top-8 select-none text-[110px] font-black leading-none opacity-[0.045] transition-transform duration-700 group-hover:scale-110 ${
                feature.dark ? 'text-white' : 'text-[#102A56]'
              }`}>
                {feature.number}
              </span>

              <div className="relative z-10 flex h-full flex-col">

                <div className="flex items-start justify-between gap-2">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl shadow-sm transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 ${
                    feature.dark
                      ? 'bg-white/10 text-[#8DB7FF]'
                      : 'bg-white text-[#0043FE]'
                  }`}>
                    {feature.icon}
                  </div>

                  <span className={`pt-2 text-[8px] font-extrabold tracking-[0.12em] ${
                    feature.dark ? 'text-[#8DB7FF]' : 'text-[#0043FE]/50'
                  }`}>
                    {feature.tag}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className={`text-xl font-black ${
                    feature.dark ? 'text-white' : 'text-[#102A56]'
                  }`}>
                    {feature.title}
                  </h3>

                  <p className={`mt-2 text-[13px] leading-7 ${
                    feature.dark ? 'text-white/60' : 'text-[#64748B]'
                  }`}>
                    {feature.description}
                  </p>
                </div>

                <div className="mt-auto pt-4">
                  <div className={`h-1 w-10 rounded-full transition-all duration-500 group-hover:w-20 ${
                    feature.dark ? 'bg-[#8DB7FF]' : 'bg-[#0043FE]/35'
                  }`} />
                </div>

              </div>
            </article>
          ))}

        </div>

        {/* Closing Statement */}
        <div
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="200"
          className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row"
        >
          <span className="text-xl text-[#0043FE]">✦</span>

          <p className="text-sm font-bold text-[#102A56] md:text-base">
            مستقبلك ما إله حدود، ومع Nexora كل خطوة بتقرّبك منه.
          </p>

          <span className="text-xl text-[#0043FE]">✦</span>
        </div>

      </div>
    </section>
  )
}

export default WhyChooseNexora

