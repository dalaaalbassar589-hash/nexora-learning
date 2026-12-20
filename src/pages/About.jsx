
import { Link } from 'react-router-dom'
import nexoraIcon from '../assets/images/nexora-icon.png'

const values = [
  {
    number: '01',
    icon: '✳',
    title: 'التعلّم المستمر',
    description:
      'نؤمن أن التطور رحلة لا تتوقف، وأن كل معرفة جديدة تفتح باباً لفرصة أكبر.',
  },
  {
    number: '02',
    icon: '⌘',
    title: 'التطبيق العملي',
    description:
      'لا نكتفي بالمعلومات النظرية، بل نهتم بتحويل المعرفة إلى مهارات يمكن استخدامها.',
  },
  {
    number: '03',
    icon: '✧',
    title: 'التميّز والإبداع',
    description:
      'نشجع التفكير المختلف، ونمنح الأفكار مساحة لتتحول إلى إنجازات حقيقية.',
  },
  {
    number: '04',
    icon: '◎',
    title: 'المرونة والوضوح',
    description:
      'نجعل رحلة التعلّم أكثر سهولة ووضوحاً، لتختار ما يناسب أهدافك وإيقاعك.',
  },
]

const fields = [
  {
    name: 'التصميم',
    english: 'DESIGN',
    icon: '✳',
    description: 'حوّل أفكارك إلى تجارب بصرية مميزة.',
    color: 'from-[#DCE8FF] to-[#A9C5FF]',
  },
  {
    name: 'البرمجة',
    english: 'DEVELOPMENT',
    icon: '</>',
    description: 'ابنِ مهاراتك واصنع حلولك الرقمية.',
    color: 'from-[#D9E8FF] to-[#9BB9F5]',
  },
  {
    name: 'التسويق',
    english: 'MARKETING',
    icon: '↗',
    description: 'تعلّم كيف تصل بأفكارك إلى العالم.',
    color: 'from-[#E4EDFF] to-[#B7CCF8]',
  },
  {
    name: 'التقنية',
    english: 'TECHNOLOGY',
    icon: '⌘',
    description: 'اكتشف التقنيات التي ترسم ملامح المستقبل.',
    color: 'from-[#D8E5FF] to-[#A5BDF0]',
  },
]

function About() {
  return (
   <main className="overflow-x-clip bg-[#F4F6FA] text-[#102A56]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden px-5 pb-24 pt-12 md:px-10 md:pb-32 md:pt-16">

        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_20%,rgba(0,67,254,0.10),transparent_35%),radial-gradient(ellipse_at_85%_70%,rgba(96,151,255,0.14),transparent_38%)]" />

        <div className="absolute -right-24 top-20 -z-10 h-72 w-72 rounded-full border border-[#0043FE]/10 md:h-96 md:w-96" />
        <div className="absolute -right-12 top-32 -z-10 h-48 w-48 rounded-full border border-[#0043FE]/10 md:h-72 md:w-72" />
        <div className="absolute -left-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#B8D0FF]/20 blur-3xl" />

        <div className="absolute right-[12%] top-32 h-2 w-2 animate-pulse rounded-full bg-[#0043FE] shadow-[0_0_18px_#0043FE]" />
        <div className="absolute left-[18%] top-48 h-3 w-3 animate-pulse rounded-full bg-[#8CB4FF] shadow-[0_0_20px_#8CB4FF]" />
        <div className="absolute bottom-24 right-[25%] h-1.5 w-1.5 rounded-full bg-[#0043FE]/50" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">

          <div className="text-center lg:text-right" data-aos="fade-up">

            <h1 className="text-4xl font-black leading-[1.5] tracking-tight sm:text-5xl md:text-6xl lg:text-[68px]">
              نحن نؤمن أن
              <span className="relative mx-2 inline-block text-[#0043FE]">
                المستقبل
                <span className="absolute -bottom-1 right-0 h-1.5 w-full rounded-full bg-[#0043FE]/20" />
              </span>
              <br />
              يبدأ من
              <span className="text-[#102A56]"> المعرفة.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base font-medium leading-9 text-[#64748B] md:text-lg lg:mx-0">
              في Nexora، نصنع مساحة تجمع بين المعرفة والطموح، ونساعدك على اكتشاف
              قدراتك وبناء مهاراتك لتخطو بثقة نحو مستقبلك.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link
                to="/courses"
                className="group inline-flex items-center gap-3 rounded-2xl bg-[#0043FE] px-7 py-4 font-bold text-white shadow-[0_12px_30px_rgba(0,67,254,0.22)] transition duration-300 hover:-translate-y-1 hover:bg-[#0036D6] hover:shadow-[0_16px_35px_rgba(0,67,254,0.30)]"
              >
                اكتشف دوراتنا
                <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
              </Link>

              <a
                href="#our-story"
                className="rounded-2xl border border-[#102A56]/10 bg-white/70 px-7 py-4 font-bold text-[#102A56] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#0043FE]/30 hover:bg-white"
              >
                تعرّف على قصتنا
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center gap-4 lg:justify-start">
              <div className="h-px w-12 bg-[#0043FE]/30" />
              <span className="text-xs font-bold tracking-[0.25em] text-[#8A9BB7]">
                LEARN BEYOND LIMITS
              </span>
            </div>
          </div>

          
{/* BRAND VISUAL */}
<div className="relative mx-auto flex aspect-square w-full max-w-[510px] scale-105 items-center justify-center lg:scale-110" data-aos="zoom-in" data-aos-delay="150">

  {/* ORBIT RINGS */}
  <div className="absolute inset-[5%] animate-[spin_45s_linear_infinite] rounded-full border border-[#0043FE]/10" />
  <div className="absolute inset-[14%] animate-[spin_35s_linear_infinite_reverse] rounded-full border border-dashed border-[#0043FE]/20" />
  <div className="absolute inset-[23%] animate-[spin_55s_linear_infinite] rounded-full border border-[#0043FE]/10" />

  {/* FLOATING PARTICLES */}
  <div className="absolute left-[13%] top-[24%] h-4 w-4 animate-[float_4s_ease-in-out_infinite] rounded-full border-4 border-white bg-[#0043FE] shadow-[0_0_22px_rgba(0,67,254,0.5)]" />

  <div className="absolute right-[14%] bottom-[23%] h-3 w-3 animate-[float_5s_ease-in-out_infinite] rounded-full bg-[#7DAAFF] shadow-[0_0_20px_#7DAAFF] [animation-delay:0.8s]" />

  <div className="absolute left-[28%] top-[12%] h-2.5 w-2.5 animate-pulse rounded-full bg-[#8DBAFF] shadow-[0_0_16px_#8DBAFF]" />

  <div className="absolute right-[25%] bottom-[12%] animate-[spin_8s_linear_infinite] text-xl text-[#0043FE]">
    ✧
  </div>

  <div className="absolute left-[18%] bottom-[28%] animate-[float_3.5s_ease-in-out_infinite] text-lg text-[#7DAAFF]">
    ✦
  </div>

  <div className="absolute right-[20%] top-[35%] h-2 w-2 animate-ping rounded-full bg-[#0043FE]/50" />

  {/* FLOATING LABELS */}
  <div className="absolute z-20 right-[8%] top-[16%] rounded-2xl border border-white/80 bg-white/70 px-5 py-4 shadow-xl shadow-[#0043FE]/5 backdrop-blur-xl">
    <span className="block text-xs font-black tracking-widest text-[#8CA0C0]">YOUR JOURNEY</span>
    <span className="mt-1 block text-base font-black text-[#0043FE]">STARTS HERE ✦</span>
  </div>

  <div className="absolute z-20 bottom-[18%] left-[5%] rounded-2xl border border-white/80 bg-white/75 px-5 py-4 shadow-[12px_-12px_30px_rgba(16,42,86,0.16),0_8px_24px_rgba(0,67,254,0.08)] backdrop-blur-xl">
    <span className="block text-sm font-bold text-[#102A56]">تعلّم • اكتشف • انطلق</span>
    <span className="mt-1 block text-xs font-bold tracking-widest text-[#8CA0C0]">BEYOND LIMITS</span>
  </div>

  {/* CIRCULAR LOGO */}
  <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-white/80 bg-white/75 shadow-[0_25px_80px_rgba(0,67,254,0.15)] backdrop-blur-2xl sm:h-56 sm:w-56 md:h-64 md:w-64">
    <div className="absolute inset-3 rounded-full border border-[#0043FE]/10" />
    <div className="absolute -inset-5 rounded-full border border-[#0043FE]/10" />
    <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_20%,rgba(0,67,254,0.12),transparent_65%)]" />

    <img
      src={nexoraIcon}
      alt="Nexora"
      className="relative z-10 h-36 w-36 object-contain drop-shadow-[0_12px_18px_rgba(0,67,254,0.15)] sm:h-44 sm:w-44 md:h-48 md:w-48"
    />

    <span className="absolute -right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 animate-[float_3s_ease-in-out_infinite] items-center justify-center rounded-xl border border-white bg-[#E6F0FF] text-xl text-[#0043FE] shadow-lg">
      ✧
    </span>

    <span className="absolute -bottom-3 left-1/2 flex h-9 w-9 -translate-x-1/2 animate-[float_4s_ease-in-out_infinite] items-center justify-center rounded-full border border-white bg-[#0043FE] text-sm text-white shadow-lg [animation-delay:0.6s]">
      ✦
    </span>
  </div>
</div>
</div>
</section>
<div className="relative isolate">

      {/* STORY */}
      <section
  id="our-story"
  className="sticky top-0 z-0 flex min-h-screen items-center scroll-mt-24 bg-[#F4F6FA] px-5 py-20 md:px-10 md:py-24"
>

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div data-aos="fade-left">
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[#0043FE]">
              <span className="h-1 w-7 rounded-full bg-[#0043FE]" />
              OUR STORY
            </span>

            <h2 className="text-3xl font-black leading-relaxed md:text-5xl">
              فكرة صغيرة،
              <br />
              <span className="text-[#0043FE]">بطموح لا يعرف الحدود.</span>
            </h2>

            <p className="mt-7 text-base font-medium leading-9 text-[#64748B]">
              بدأت فكرة Nexora من إيماننا بأن التعلّم يجب أن يكون أقرب إلى الجميع،
              وأن امتلاك المهارة المناسبة قد يكون بداية تغيير كبير في حياة الإنسان.
            </p>

            <p className="mt-4 text-base font-medium leading-9 text-[#64748B]">
              لذلك صممنا Nexora لتكون مساحة تعليمية تجمع مجالات متنوعة في مكان واحد،
              وتمنح المتعلّم فرصة استكشاف اهتماماته، وتطوير قدراته، والتقدم خطوة
              بعد خطوة نحو أهدافه.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F0FF] text-2xl text-[#0043FE]">✧</div>
              <div>
                <p className="font-black text-[#102A56]">LEARN BEYOND LIMITS</p>
                <p className="mt-1 text-sm font-medium text-[#8A9BB7]">مساحة لطموحك، وأفق لمستقبلك.</p>
              </div>
            </div>
          </div>

          <div className="relative" data-aos="fade-right">
            <div className="absolute -inset-5 rounded-[40px] bg-[#B8D0FF]/30 blur-2xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-white bg-white p-7 shadow-[0_25px_70px_rgba(16,42,86,0.08)] md:p-10">

              <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full border-[25px] border-[#E6F0FF]/70" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-[0.2em] text-[#9AABC5]">THE NEXORA IDEA</span>
                  <span className="text-2xl text-[#0043FE]">✳</span>
                </div>

                <div className="my-10 flex items-center justify-center">
                  <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-[#E6F0FF]">
                    <div className="absolute inset-3 rounded-full border border-dashed border-[#0043FE]/30" />
                    <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-white shadow-xl shadow-[#0043FE]/10">
                      <img src={nexoraIcon} alt="" className="h-20 w-20 object-contain" />
                    </div>
                    <span className="absolute -right-1 top-8 h-3 w-3 rounded-full bg-[#0043FE]" />
                    <span className="absolute -bottom-1 left-8 h-2.5 w-2.5 rounded-full bg-[#8BB5FF]" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    ['01', 'تعلّم'],
                    ['02', 'طوّر'],
                    ['03', 'انطلق'],
                  ].map(([number, label]) => (
                    <div key={number} className="rounded-2xl bg-[#F4F7FC] px-2 py-4 text-center">
                      <span className="block text-xs font-black text-[#0043FE]">{number}</span>
                      <span className="mt-2 block text-sm font-black text-[#102A56]">{label}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-center text-xs font-bold tracking-widest text-[#A0AEC3]">
                  KNOWLEDGE IS YOUR NEXT STEP
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
{/* MISSION & VISION */}
<section className="relative z-10 overflow-hidden rounded-t-[36px] bg-[#102A56] px-5 pb-40 pt-20 shadow-[0_-20px_50px_rgba(16,42,86,0.12)] md:rounded-t-[48px] md:px-10 md:pb-44 md:pt-24">

  {/* SPACE DECORATIONS */}
  <div className="absolute -right-28 -top-32 h-80 w-80 rounded-full border border-white/10" />
  <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/10" />
  <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#0043FE]/20 blur-3xl" />
  <div className="absolute right-[30%] top-20 h-2 w-2 rounded-full bg-[#7FB0FF] shadow-[0_0_18px_#7FB0FF]" />

  

  {/* CONTENT */}
  <div className="relative z-10 mx-auto max-w-7xl">

    <div className="mb-14 text-center" data-aos="fade-up">
      <span className="text-xs font-black tracking-[0.25em] text-[#8DBAFF]">
        OUR PURPOSE
      </span>

      <h2 className="mt-4 text-3xl font-black text-white md:text-5xl">
        ما الذي يدفعنا إلى الأمام؟
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-8 text-blue-100/65 md:text-base">
        لكل رحلة وجهة، ولكل فكرة هدف. وهذه هي البوصلة التي توجه Nexora.
      </p>
    </div>

    <div className="grid gap-6 md:grid-cols-2">

      {/* MISSION CARD */}
      <div
        className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.07] p-8 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#75A9FF]/40 hover:bg-white/[0.10] md:p-10"
        data-aos="fade-up"
      >
        <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-[#0043FE]/20 blur-2xl transition duration-500 group-hover:scale-150" />

        <div className="relative">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8DBAFF]/20 bg-[#0043FE]/20 text-3xl text-[#9CC5FF]">
              ◎
            </div>

            <span className="text-xs font-black tracking-[0.2em] text-white/30">
              01 / MISSION
            </span>
          </div>

          <h3 className="text-2xl font-black text-white">رسالتنا</h3>

          <p className="mt-5 text-sm font-medium leading-9 text-blue-100/90 md:text-base">
            تقديم تجربة تعليمية مرنة وملهمة، تتيح للمتعلمين اكتساب المعرفة
            وتطوير المهارات العملية، ضمن رحلة واضحة تشجعهم على الاستمرار
            وتحقيق طموحاتهم.
          </p>

          <div className="mt-8 h-1 w-16 rounded-full bg-[#0043FE] transition-all duration-500 group-hover:w-28" />
        </div>
      </div>

      {/* VISION CARD */}
      <div
        className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.07] p-8 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#75A9FF]/40 hover:bg-white/[0.10] md:p-10"
        data-aos="fade-up"
        data-aos-delay="150"
      >
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#8DBAFF]/10 blur-2xl transition duration-500 group-hover:scale-150" />

        <div className="relative">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8DBAFF]/20 bg-[#0043FE]/20 text-3xl text-[#9CC5FF]">
              ✧
            </div>

            <span className="text-xs font-black tracking-[0.2em] text-white/30">
              02 / VISION
            </span>
          </div>

          <h3 className="text-2xl font-black text-white">رؤيتنا</h3>

          <p className="mt-5 text-sm font-medium leading-9 text-blue-100/90 md:text-base">
            أن نكون مساحة تعليمية تلهم الأفراد لاكتشاف إمكاناتهم، وتساعدهم
            على مواكبة عالم يتغير باستمرار، ليصبح التعلّم نقطة انطلاق
            نحو فرص ومستقبل أفضل.
          </p>

          <div className="mt-8 h-1 w-16 rounded-full bg-[#8DBAFF] transition-all duration-500 group-hover:w-28" />
        </div>
      </div>

    </div>
  </div>
  {/* SPACE TO LIGHT TRANSITION */}
<div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-36 bg-[linear-gradient(to_bottom,transparent_0%,rgba(184,208,255,0.18)_35%,rgba(220,232,255,0.75)_75%,#F4F6FA_100%)]" />
</section>

      </div>

      
{/* VALUES */}
<section className="relative px-5 py-20 md:px-10 md:py-28">

  <div className="absolute left-0 top-20 h-64 w-64 rounded-full bg-[#DCE8FF]/40 blur-3xl" />

  <div className="relative mx-auto max-w-7xl">

    <div className="mb-12 text-center" data-aos="fade-up">
      <span className="text-xs font-black tracking-[0.25em] text-[#0043FE]">WHAT WE BELIEVE IN</span>
      <h2 className="mt-4 text-3xl font-black md:text-5xl">قيم تصنع الفرق.</h2>
      <p className="mx-auto mt-5 max-w-xl text-sm font-medium leading-8 text-[#8291A8] md:text-base">
        ليست مجرد كلمات، بل مبادئ نريد أن تنعكس في كل تجربة تعليمية داخل Nexora.
      </p>
    </div>

    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {values.map((value, index) => (
        <div
          key={value.number}
          className="group relative overflow-hidden rounded-[26px] border border-[#E6ECF5] bg-white p-7 shadow-[0_12px_35px_rgba(16,42,86,0.035)] transition duration-500 hover:-translate-y-2 hover:border-[#B8D0FF] hover:shadow-[0_22px_45px_rgba(0,67,254,0.10)]"
          data-aos="fade-up"
          data-aos-delay={index * 100}
        >
          {/* EXPANDING CIRCLE */}
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#E6F0FF]/70 transition duration-500 group-hover:scale-150" />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black tracking-widest text-[#A9B7CC]">
                {value.number}
              </span>

              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F0FF] text-2xl font-black text-[#0043FE] transition duration-500 group-hover:rotate-12 group-hover:scale-110">
                {value.icon}
              </span>
            </div>

            <h3 className="mt-8 text-lg font-black">{value.title}</h3>

            <p className="mt-4 text-sm font-medium leading-8 text-[#8291A8]">
              {value.description}
            </p>

            <div className="mt-7 flex items-center gap-2">
              <span className="h-1 w-7 rounded-full bg-[#0043FE] transition-all duration-500 group-hover:w-12" />
              <span className="h-1 w-1 rounded-full bg-[#B8D0FF]" />
              <span className="h-1 w-1 rounded-full bg-[#DCE8FF]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


      
{/* FIELDS — EXPLORE YOUR DIMENSIONS */}
<section
  id="learning-fields"
  className="relative scroll-mt-28 overflow-hidden bg-[#F4F6FA] px-5 pt-6 pb-24 md:px-10 md:pt-8 md:pb-32"
>
  {/* BACKGROUND DETAILS */}
  <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#DCE8FF]/50 blur-[100px]" />
  <div className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-[#B8D0FF]/30 blur-[100px]" />

  <div className="relative mx-auto max-w-7xl">

    {/* SECTION INTRO */}
   <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between"
      data-aos="fade-up">

      <div>
        <span className="text-xs font-black tracking-[0.25em] text-[#0043FE]">
          EXPLORE YOUR DIMENSIONS
        </span>

        <h2 className="mt-5 text-3xl font-black leading-tight text-[#102A56] md:text-5xl">
          لكل شغف، <br />
          <span className="text-[#0043FE]">مساحة ينمو فيها.</span>
        </h2>
      </div>

      <p className="max-w-md text-sm font-medium leading-8 text-[#8291A8] md:text-base">
        من الإبداع البصري إلى عالم التكنولوجيا، اكتشف المجال الذي يشبه طموحك
        وابدأ ببناء مهاراتك خطوة بخطوة.
      </p>
    </div>

    {/* MAIN EXPERIENCE */}
    <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

      {/* VISUAL SIDE */}
      <div className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center"
        data-aos="zoom-in">

       {/* ORBIT RINGS */}
<div className="absolute inset-[5%] animate-[spin_35s_linear_infinite] rounded-full border border-[#B8D0FF]/70" />

<div className="absolute inset-[15%] animate-[spin_28s_linear_infinite_reverse] rounded-full border border-[#B8D0FF]/60" />

<div className="absolute inset-[25%] animate-[spin_45s_linear_infinite] rounded-full border border-[#B8D0FF]/50" />

       {/* GLOW */}
<div className="absolute h-[65%] w-[65%] animate-pulse rounded-full bg-[#0043FE]/10 blur-[65px]" />

        {/* CENTER */}
        <div className="relative z-10 flex h-[48%] w-[48%] flex-col items-center justify-center rounded-full border border-white/80 bg-gradient-to-br from-[#FFFFFF] via-[#E6F0FF] to-[#B8D0FF]/70 shadow-[0_25px_80px_rgba(0,67,254,0.13)]">
          <span className="text-6xl font-black tracking-tighter text-[#0043FE] md:text-7xl">
            04
          </span>
          <span className="mt-2 text-xs font-black tracking-[0.2em] text-[#102A56]/60">
            LEARNING FIELDS
          </span>
        </div>

       {/* FLOATING POINTS */}
<div className="absolute right-[15%] top-[19%] h-4 w-4 animate-[float_4s_ease-in-out_infinite] rounded-full bg-[#0043FE] shadow-[0_0_25px_rgba(0,67,254,0.5)]" />

<div className="absolute bottom-[20%] left-[17%] h-3 w-3 animate-[float_5s_ease-in-out_infinite] rounded-full bg-[#7FAAFF] shadow-[0_0_20px_rgba(0,67,254,0.4)] [animation-delay:0.7s]" />

<div className="absolute left-[12%] top-[32%] h-2 w-2 animate-pulse rounded-full bg-[#102A56]/40" />

<div className="absolute bottom-[15%] right-[28%] h-2 w-2 animate-[float_4.5s_ease-in-out_infinite] rounded-full bg-[#0043FE]/60 [animation-delay:1.2s]" />

        {/* ORBIT LABELS */}
        <div className="absolute right-0 top-[42%] rounded-full border border-[#DCE8FF] bg-white/80 px-4 py-2 text-[10px] font-black tracking-widest text-[#0043FE] shadow-lg backdrop-blur-xl">
          CREATE
        </div>

        <div className="absolute bottom-[8%] left-[5%] rounded-full border border-[#DCE8FF] bg-white/80 px-4 py-2 text-[10px] font-black tracking-widest text-[#0043FE] shadow-lg backdrop-blur-xl">
          DISCOVER
        </div>
      </div>

      {/* FIELDS LIST */}
      <div className="relative">

        {[
          {
            number: '01',
            title: 'التصميم والإبداع',
            subtitle: 'DESIGN & CREATIVITY',
            description: 'حوّل أفكارك إلى تجارب بصرية وهوّيات تترك أثراً.',
            symbol: '✳',
          },
          {
            number: '02',
            title: 'البرمجة والتطوير',
            subtitle: 'PROGRAMMING & DEVELOPMENT',
            description: 'ابنِ حلولاً رقمية واصنع أفكارك باستخدام التكنولوجيا.',
            symbol: '</>',
          },
          {
            number: '03',
            title: 'التسويق وصناعة المحتوى',
            subtitle: 'MARKETING & CONTENT',
            description: 'تعلّم كيف تصل بالأفكار إلى الجمهور وتصنع حضوراً مؤثراً.',
            symbol: '↗',
          },
          {
            number: '04',
            title: 'التكنولوجيا والابتكار',
            subtitle: 'TECHNOLOGY & INNOVATION',
            description: 'استكشف التقنيات الحديثة وافتح آفاقاً جديدة للمستقبل.',
            symbol: '⌘',
          },
        ].map((field, index) => (
          <div
            key={field.number}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="group relative flex items-center gap-5 border-b border-[#DCE5F2] py-7 transition-all duration-500 hover:border-[#0043FE]/40 md:gap-7 md:py-8"
          >

            {/* NUMBER */}
            <span className="text-xs font-black tracking-widest text-[#A9B7CC] transition-colors duration-300 group-hover:text-[#0043FE]">
              {field.number}
            </span>

            {/* SYMBOL */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#DCE8FF] bg-white text-xl font-black text-[#0043FE] shadow-[0_8px_25px_rgba(16,42,86,0.04)] transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:border-[#0043FE]/30 group-hover:bg-[#0043FE] group-hover:text-white group-hover:shadow-[0_12px_30px_rgba(0,67,254,0.2)]">
              {field.symbol}
            </div>

            {/* TEXT */}
            <div className="min-w-0 flex-1">
              <span className="text-[9px] font-black tracking-[0.16em] text-[#9AAAC0] md:text-[10px]">
                {field.subtitle}
              </span>

              <h3 className="mt-1 text-base font-black text-[#102A56] transition-colors duration-300 group-hover:text-[#0043FE] md:text-xl">
                {field.title}
              </h3>

              <p className="mt-2 text-xs font-medium leading-7 text-[#8291A8] md:text-sm">
                {field.description}
              </p>
            </div>

            {/* HOVER LINE */}
            <div className="absolute bottom-0 right-0 h-[2px] w-0 bg-[#0043FE] transition-all duration-500 group-hover:w-full" />

          </div>
        ))}

      </div>
    </div>

    {/* BOTTOM NOTE */}
    <div className="mt-16 flex flex-col items-center justify-center gap-3 text-center"
      data-aos="fade-up">

      <div className="h-px w-20 bg-gradient-to-r from-transparent via-[#0043FE]/40 to-transparent" />

      <p className="text-xs font-bold tracking-wide text-[#8291A8]">
        YOUR POTENTIAL HAS NO LIMITS
      </p>

    </div>

  </div>
</section>


      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#F4F6FA] px-5 py-20 md:px-10 md:py-24">

        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#DCE8FF]/60 to-transparent" />

        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[34px] bg-[#102A56] px-7 py-14 text-center text-white shadow-[0_25px_70px_rgba(16,42,86,0.18)] md:px-14 md:py-16" data-aos="zoom-in">

          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-8 -top-16 h-48 w-48 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#0043FE]/30 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-black tracking-[0.2em] text-[#A9CCFF]">
              YOUR NEXT CHAPTER
              <span>✦</span>
            </span>

            <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-black leading-relaxed md:text-5xl">
              رحلتك القادمة تبدأ
              <span className="text-[#8DBAFF]"> بخطوة واحدة.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm font-medium leading-8 text-blue-100/65 md:text-base">
              لا تنتظر اللحظة المثالية لتبدأ. اكتشف ما يمكنك تعلّمه اليوم،
              واجعل كل خطوة تقرّبك من النسخة التي تطمح أن تكونها.
            </p>

          <Link
  to="/courses"
  onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
  className="group mt-9 inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 font-black text-[#0043FE] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#E6F0FF]"
>
  ابدأ رحلتك الآن
  <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
</Link>
          </div>
        </div>
      </section>

    </main>
  )
}

export default About
