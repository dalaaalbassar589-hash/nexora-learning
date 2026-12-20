
import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import nexoraIcon from '../../assets/images/nexora-icon.png'

const planets = [
  {
    id: 'design',
    name: 'التصميم',
    english: 'DESIGN',
    description:
      'حوّل أفكارك إلى تجارب بصرية استثنائية، وتعلّم كيف تصنع تصاميم تترك أثراً.',
    count: '2+ دورات متاحة',
    position: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2',
    size: 'h-24 w-24 md:h-32 md:w-32',
    colors: 'from-[#BBD7FF] via-[#568EFF] to-[#173FBD]',
    glow: 'shadow-[0_0_55px_rgba(74,137,255,0.5)]',
  },
  {
    id: 'programming',
    name: 'البرمجة',
    english: 'DEVELOPMENT',
    description:
      'ابني حلولاً رقمية واصنع المستقبل من خلال تعلم البرمجة وتطوير التطبيقات.',
    count: '2+ دورات متاحة',
    position: 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2',
    size: 'h-24 w-24 md:h-36 md:w-36',
    colors: 'from-[#397DFF] via-[#1244B5] to-[#071B4D]',
    glow: 'shadow-[0_0_65px_rgba(0,100,255,0.55)]',
  },
  {
    id: 'marketing',
    name: 'التسويق',
    english: 'MARKETING',
    description:
      'اكتشف أسرار التسويق الرقمي وصناعة المحتوى الذي يجذب الجمهور.',
    count: '1+ دورات متاحة',
    position: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
    size: 'h-24 w-24 md:h-32 md:w-32',
    colors: 'from-[#C6DFFF] via-[#568AFF] to-[#243FAD]',
    glow: 'shadow-[0_0_55px_rgba(100,130,255,0.5)]',
  },
  {
    id: 'technology',
    name: 'التقنية',
    english: 'TECHNOLOGY',
    description:
      'استكشف عالماً من الابتكار والتقنيات الحديثة والمهارات المستقبلية.',
    count: '1+ دورات متاحة',
    position: 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2',
    size: 'h-24 w-24 md:h-36 md:w-36',
    colors: 'from-[#65CFFF] via-[#155AC9] to-[#071B4D]',
    glow: 'shadow-[0_0_65px_rgba(0,160,255,0.5)]',
  },
]

const stars = [
  ['5%', '12%', '2px'],
  ['13%', '38%', '3px'],
  ['21%', '17%', '2px'],
  ['29%', '8%', '2px'],
  ['37%', '25%', '3px'],
  ['45%', '10%', '2px'],
  ['54%', '18%', '2px'],
  ['62%', '7%', '3px'],
  ['72%', '13%', '2px'],
  ['82%', '8%', '2px'],
  ['93%', '22%', '3px'],
  ['8%', '66%', '2px'],
  ['17%', '83%', '3px'],
  ['27%', '73%', '2px'],
  ['39%', '91%', '2px'],
  ['51%', '78%', '3px'],
  ['63%', '89%', '2px'],
  ['74%', '72%', '2px'],
  ['86%', '84%', '3px'],
  ['96%', '65%', '2px'],
]

function PlanetArtwork({ id }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="relative z-10 h-[76%] w-[76%] drop-shadow-[0_5px_12px_rgba(0,0,0,0.4)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {id === 'design' && (
        <>
          <path d="M25 35L88 23L100 82L36 94Z" fill="#D9E8FF" fillOpacity=".2" stroke="#E8F4FF" strokeWidth="2" />
          <path d="M35 42L88 32L94 75L42 86Z" fill="#173D99" fillOpacity=".75" />
          <path d="M43 50L83 42" stroke="#6CD8FF" strokeWidth="3" strokeLinecap="round" />
          <path d="M45 60L67 55" stroke="#A8BFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M47 70L77 64" stroke="#A8BFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M78 14L94 7L104 16L98 31L82 28Z" fill="#F3A9FF" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M76 17L45 82" stroke="#F1F6FF" strokeWidth="5" strokeLinecap="round" />
          <path d="M76 17L83 11" stroke="#6BCBFF" strokeWidth="5" strokeLinecap="round" />
          <circle cx="30" cy="27" r="8" fill="#F4A8FF" />
          <circle cx="30" cy="27" r="4" fill="#FFFFFF" />
          <circle cx="96" cy="91" r="5" fill="#61DBFF" />
        </>
      )}

      {id === 'programming' && (
        <>
          <path d="M17 37L103 27L105 78L20 89Z" fill="#061A4B" stroke="#75DFFF" strokeWidth="2.5" />
          <path d="M25 43L96 35L97 72L27 81Z" fill="#0C2C70" />
          <path d="M46 51L35 60L46 68" stroke="#42D9FF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M74 48L85 57L74 66" stroke="#8A9BFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M65 47L56 70" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M35 91L91 84L105 95L47 104Z" fill="#8BDFFF" fillOpacity=".55" stroke="#D8F5FF" strokeWidth="2" />
          <circle cx="25" cy="25" r="7" fill="#55D9FF" />
          <circle cx="98" cy="17" r="5" fill="#B79CFF" />
        </>
      )}

      {id === 'marketing' && (
        <>
          <path d="M23 45L85 24V78L23 62Z" fill="#E4EFFF" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M23 45L85 24V78L23 62Z" fill="#426DDB" fillOpacity=".55" />
          <path d="M23 47L10 44V63L23 60Z" fill="#B6E9FF" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M36 65L46 92" stroke="#E5F5FF" strokeWidth="7" strokeLinecap="round" />
          <path d="M46 92L58 89" stroke="#A7D5FF" strokeWidth="7" strokeLinecap="round" />
          <rect x="76" y="69" width="10" height="23" rx="3" fill="#50D8FF" />
          <rect x="91" y="57" width="10" height="35" rx="3" fill="#8D8BFF" />
          <rect x="106" y="42" width="8" height="50" rx="3" fill="#F2A5FF" />
          <path d="M83 16L87 7L91 16L100 20L91 24L87 33L83 24L74 20Z" fill="#FFFFFF" />
          <circle cx="19" cy="25" r="9" fill="#F1A7FF" />
          <path d="M15 25L18 28L24 21" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {id === 'technology' && (
        <>
          <rect x="29" y="27" width="62" height="62" rx="12" fill="#0B2C70" stroke="#74E5FF" strokeWidth="3" transform="rotate(-8 60 58)" />
          <rect x="40" y="39" width="40" height="40" rx="7" fill="#164EA8" stroke="#B1F2FF" strokeWidth="2" transform="rotate(-8 60 58)" />
          <path d="M51 51L44 58L51 65M69 51L76 58L69 65M64 48L56 69" stroke="#6DE8FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {Array.from({ length: 5 }).map((_, i) => (
            <g key={i}>
              <path d={`M${34 + i * 12} 20V28`} stroke="#8BEAFF" strokeWidth="3" strokeLinecap="round" />
              <path d={`M${34 + i * 12} 88V96`} stroke="#8BEAFF" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          <circle cx="24" cy="35" r="5" fill="#B9A5FF" />
          <circle cx="99" cy="82" r="7" fill="#51DFFF" />
          <path d="M94 20L99 10L104 20L114 25L104 30L99 40L94 30L84 25Z" fill="#FFFFFF" />
        </>
      )}
    </svg>
  )
}

function LearningUniverse() {
  const [activePlanet, setActivePlanet] = useState(null)
  const universeRef = useRef(null)

  const selectedPlanet = planets.find(
    (planet) => planet.id === activePlanet
  )

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        universeRef.current &&
        !universeRef.current.contains(event.target)
      ) {
        setActivePlanet(null)
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick)

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick)
    }
  }, [])

  return (
    <section 
     id="learning-universe"
     className="paper-reveal relative z-10 isolate -mt-16 overflow-hidden rounded-t-[36px] bg-[#050D25] px-5 py-14 shadow-[0_-20px_60px_rgba(16,42,86,0.12)] md:-mt-20 md:py-20">

      {/* Cosmic Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_35%,rgba(0,67,254,0.24),transparent_42%),radial-gradient(ellipse_at_82%_60%,rgba(91,58,220,0.18),transparent_40%),linear-gradient(135deg,#050D25_0%,#091B43_48%,#050D25_100%)]" />

        <div className="absolute -left-40 top-[15%] h-[500px] w-[500px] rounded-full bg-[#0043FE]/15 blur-[130px]" />
        <div className="absolute -right-40 bottom-[5%] h-[550px] w-[550px] rounded-full bg-[#6246D9]/15 blur-[140px]" />
        <div className="absolute left-[38%] top-[45%] h-[300px] w-[300px] rounded-full bg-[#168DFF]/10 blur-[110px]" />

        <div className="absolute -left-[15%] bottom-[5%] h-40 w-[80%] rotate-[-18deg] rounded-full bg-gradient-to-r from-transparent via-[#176CFF]/15 to-transparent blur-[55px]" />
        <div className="absolute -right-[10%] top-[12%] h-32 w-[70%] rotate-[25deg] rounded-full bg-gradient-to-r from-transparent via-[#8D66FF]/10 to-transparent blur-[60px]" />

        {stars.map(([left, top, size], index) => (
          <span
            key={index}
            className="absolute animate-[twinkle_3s_ease-in-out_infinite]"
            style={{
              left,
              top,
              width: size,
              height: size,
              animationDelay: `${(index % 7) * 0.4}s`,
            }}
          >
            <span className="block h-full w-full rounded-full bg-white shadow-[0_0_9px_2px_rgba(130,190,255,0.8)]" />
          </span>
        ))}

        <span className="absolute left-[12%] top-[24%] h-1 w-1 animate-pulse rounded-full bg-[#A8D9FF] shadow-[0_0_18px_5px_rgba(74,153,255,0.8)]" />
        <span className="absolute right-[17%] top-[38%] h-1 w-1 animate-pulse rounded-full bg-white shadow-[0_0_18px_5px_rgba(155,132,255,0.8)]" />
        <span className="absolute bottom-[20%] left-[48%] h-1 w-1 animate-pulse rounded-full bg-white shadow-[0_0_15px_4px_rgba(74,153,255,0.8)]" />

        <div className="absolute left-[8%] top-[55%] h-2 w-2 animate-[float_8s_ease-in-out_infinite] rounded-full border border-[#75BFFF]/60 bg-[#75BFFF]/20" />
        <div className="absolute right-[8%] top-[25%] h-3 w-3 animate-[float_10s_ease-in-out_infinite] rounded-full border border-[#B49AFF]/60 bg-[#B49AFF]/20" />
        <div className="absolute bottom-[12%] right-[38%] h-2 w-2 animate-[float_7s_ease-in-out_infinite] rounded-full bg-[#6CCFFF]/50" />
        {/* Smooth Bottom Fade */}
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent via-[#050D25]/80 to-[#050D25]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <div
          data-aos="fade-up"
          data-aos-duration="1000"
          className="mb-10 mt-10 text-center md:mb-12 md:mt-14"
        >

          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#6EAFFF]/20 bg-[#102A56]/40 px-5 py-2 text-sm font-bold text-[#9CCBFF] backdrop-blur-xl">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#54CFFF] shadow-[0_0_12px_#54CFFF]" />
            EXPLORE YOUR POSSIBILITIES
          </span>

          <h2 className="text-4xl font-black leading-tight text-white md:text-6xl">
            عالمك المعرفي
            <span className="mt-2 block bg-gradient-to-r from-[#5DAAFF] via-[#B8CFFF] to-[#8B9CFF] bg-clip-text text-transparent">
              يبدأ من هنا.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#B6C8E8]/75 md:text-lg">
            كل مجال هو عالم جديد، وكل مهارة تفتح أمامك مجرة من الفرص.
            اختر وجهتك وانطلق
          </p>
        </div>

        {/* Universe + Information Layout */}
        <div
          ref={universeRef}
          dir="ltr"
          className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16"
        >

          {/* LEFT: Universe Scene */}
          <div
            data-aos="zoom-in"
            data-aos-duration="1200"
            data-aos-delay="150"
            className="relative mx-auto w-full max-w-[510px]"
          >

            <div className="relative flex aspect-square items-center justify-center">

              {/* Orbit Rings */}
              <div className="absolute h-[48%] w-[48%] rounded-full border border-[#6BBFFF]/20 shadow-[0_0_20px_rgba(0,100,255,0.08)]" />
              <div className="absolute h-[72%] w-[72%] animate-[spin_90s_linear_infinite] rounded-full border border-dashed border-[#6BBFFF]/25 motion-reduce:animate-none" />
              <div className="absolute h-[96%] w-[96%] rounded-full border border-[#7A8FFF]/15" />
              <div className="absolute h-[85%] w-[85%] animate-[spin_70s_linear_infinite_reverse] rounded-full border border-[#A18BFF]/15 motion-reduce:animate-none" />

              {/* Orbital Light Points */}
              <div className="absolute left-[8%] top-[35%] h-2 w-2 rounded-full bg-[#6CDFFF] shadow-[0_0_18px_5px_rgba(60,190,255,0.6)]" />
              <div className="absolute right-[14%] top-[22%] h-2 w-2 rounded-full bg-[#A78BFF] shadow-[0_0_18px_5px_rgba(140,110,255,0.7)]" />
              <div className="absolute bottom-[17%] right-[25%] h-2 w-2 rounded-full bg-[#7DCBFF] shadow-[0_0_18px_5px_rgba(60,160,255,0.7)]" />

              <div className="absolute bottom-[27%] left-[13%] text-xl text-[#83CFFF] drop-shadow-[0_0_12px_#3B9BFF]">
                ✦
              </div>

              <div className="absolute right-[28%] top-[9%] text-lg text-[#B6A1FF] drop-shadow-[0_0_12px_#9478FF]">
                ✧
              </div>

              {/* Central Nexora Planet */}
              <div className="relative z-20 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-white/80 bg-gradient-to-br from-white via-[#E6F0FF] to-[#A8C9FF] shadow-[0_0_45px_rgba(91,157,255,0.45),inset_0_0_35px_rgba(255,255,255,0.9)] backdrop-blur-xl md:h-48 md:w-48">

                <div className="absolute inset-2 rounded-full border border-[#0043FE]/15" />
                <div className="absolute inset-5 rounded-full border border-dashed border-[#0043FE]/15" />
                <div className="absolute left-[15%] top-[15%] h-10 w-10 rounded-full bg-white/70 blur-xl" />

                <img
                  src={nexoraIcon}
                  alt="Nexora"
                  className="relative z-10 h-20 w-20 object-contain drop-shadow-[0_5px_12px_rgba(0,67,254,0.2)] md:h-28 md:w-28"
                />

                <span className="relative z-10 -mt-5 text-xl font-black text-[#102A56] md:-mt-7 md:text-2xl">
                  Nexora
                </span>

                <span className="-mt-0.5 text-[8px] font-bold tracking-[2px] text-[#0043FE] md:text-[10px]">
                  LEARN BEYOND LIMITS
                </span>
              </div>

              {/* Rotating Orbit */}
              <div className="absolute inset-[8%] animate-[spin_65s_linear_infinite] motion-reduce:animate-none">

                {planets.map((planet) => (
                  <div
                    key={planet.id}
                    className={`absolute ${planet.position}`}
                  >

                    <div className="animate-[spin_65s_linear_infinite_reverse] motion-reduce:animate-none">

                      <button
                        type="button"
                        onClick={() =>
                          setActivePlanet(
                            activePlanet === planet.id ? null : planet.id
                          )
                        }
                        aria-pressed={activePlanet === planet.id}
                        aria-label={`عرض معلومات مجال ${planet.name}`}
                        className={`group flex flex-col items-center rounded-full outline-none transition-all duration-500 ${
                          activePlanet === planet.id ? 'scale-110' : ''
                        }`}
                      >

                        {/* Planet */}
                        <div
                          className={`${planet.size} ${planet.colors} ${planet.glow} relative flex items-center justify-center overflow-hidden rounded-full border border-white/50 transition-all duration-500 group-hover:scale-125 group-hover:rotate-6 group-focus-visible:scale-125 ${
                            activePlanet === planet.id
                              ? 'scale-110 ring-4 ring-[#8CCBFF]/30'
                              : ''
                          }`}
                        >

                          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.85),transparent_28%),radial-gradient(circle_at_75%_80%,rgba(0,0,30,0.5),transparent_55%)]" />
                          <div className="absolute inset-[8%] rounded-full border border-white/20" />
                          <div className="absolute left-[13%] top-[24%] h-[18%] w-[18%] rounded-full bg-white/25 blur-md" />
                          <div className="absolute bottom-[16%] right-[14%] h-[12%] w-[12%] rounded-full bg-white/30 blur-sm" />

                          <PlanetArtwork id={planet.id} />

                          <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/25 via-transparent to-transparent" />

                        </div>

                        {/* Planet Orbit Ring */}
                        <div className="pointer-events-none absolute top-[32%] h-[34%] w-[145%] rotate-[-18deg] rounded-[50%] border border-[#B6DFFF]/60 shadow-[0_0_12px_rgba(80,170,255,0.35)]" />

                        {/* Planet Label */}
                        <div
                          className={`relative z-20 mt-2 rounded-2xl border px-3 py-2 text-center shadow-[0_5px_25px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 md:px-4 ${
                            activePlanet === planet.id
                              ? 'border-[#7BCBFF]/50 bg-[#0C3475]/95 shadow-[0_0_25px_rgba(0,120,255,0.35)]'
                              : 'border-white/20 bg-[#0A1B3B]/90 group-hover:-translate-y-1 group-hover:border-[#8BCBFF]/50'
                          }`}
                        >
                          <h3 className="whitespace-nowrap text-xs font-black text-white md:text-base">
                            {planet.name}
                          </h3>

                          <p className="mt-0.5 text-[8px] font-bold tracking-wider text-[#9CCBFF] md:text-[9px]">
                            {planet.english}
                          </p>
                        </div>

                      </button>
                    </div>
                  </div>
                ))}

              </div>
            </div>

            {/* Universe Hint */}
            <div
              dir="rtl"
              data-aos="fade-up"
              data-aos-delay="300"
              data-aos-duration="900"
              className="mt-7 flex items-center justify-center gap-3 text-sm font-medium text-[#AFC8E9]/70"
            >
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#6CBFFF]/60" />
              <span className="text-[#8DCFFF]">✧</span>
              اختر أحد الكواكب لاستكشاف عالمه
              <span className="text-[#8DCFFF]">✧</span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#6CBFFF]/60" />
            </div>
          </div>

          {/* RIGHT: Information Panel */}
          <div
            dir="rtl"
            data-aos="fade-left"
            data-aos-duration="1100"
            data-aos-delay="250"
            className="relative flex min-h-[360px] items-center"
          >

            <div
              className={`relative min-h-[360px] w-full overflow-hidden rounded-[32px] border p-7 backdrop-blur-2xl transition-all duration-700 ease-in-out md:p-10 ${
                selectedPlanet
                  ? 'border-[#8EC9FF]/30 bg-[#071B40]/80 shadow-[0_25px_80px_rgba(0,0,0,0.35),0_0_40px_rgba(0,100,255,0.12)]'
                  : 'border-dashed border-[#6FAFFF]/25 bg-[#0B1E42]/35 shadow-none'
              }`}
            >

              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br from-[#102A56]/95 via-[#091B3C]/95 to-[#07132C]/95 transition-opacity duration-700 ${
                  selectedPlanet ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <div
                className={`pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full blur-[90px] transition-all duration-700 ${
                  selectedPlanet?.id === 'design'
                    ? 'bg-[#719AFF]/30 opacity-100'
                    : selectedPlanet?.id === 'programming'
                    ? 'bg-[#0043FE]/40 opacity-100'
                    : selectedPlanet?.id === 'marketing'
                    ? 'bg-[#8B79FF]/35 opacity-100'
                    : selectedPlanet?.id === 'technology'
                    ? 'bg-[#21CFFF]/30 opacity-100'
                    : 'opacity-0'
                }`}
              />

              <div
                className={`pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#0043FE]/20 blur-[90px] transition-opacity duration-700 ${
                  selectedPlanet ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <div
                className={`pointer-events-none absolute -right-12 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-white/[0.07] transition-opacity duration-700 ${
                  selectedPlanet ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <div
                className={`pointer-events-none absolute -right-5 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full border border-dashed border-white/[0.08] transition-opacity duration-700 ${
                  selectedPlanet ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Empty State */}
              {!selectedPlanet && (
                <div className="relative z-10 flex min-h-[308px] animate-[fadeIn_0.5s_ease-out] flex-col items-center justify-center text-center">

                  <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#6DAFFF]/25 bg-[#102A56]/70 text-4xl text-[#8CCBFF] shadow-[0_0_35px_rgba(0,100,255,0.2)]">
                    <div className="absolute inset-2 rounded-full border border-dashed border-[#8CCBFF]/30" />
                    <span className="relative">✧</span>
                  </div>

                  <h3 className="text-2xl font-black text-white">
                    اختر عالمك القادم
                  </h3>

                  <p className="mt-4 max-w-xs text-sm leading-8 text-[#B6C8E8]/70">
                    كل كوكب يخفي عالماً من المهارات والمعرفة.
                    اضغط على أحد الكواكب لتتعرف على مجاله ودوراته.
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-xs font-bold text-[#8DCBFF]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#54CFFF] shadow-[0_0_10px_#54CFFF]" />
                    بانتظار اختيارك
                  </div>

                </div>
              )}

              {/* Selected Planet Content */}
              {selectedPlanet && (
                <div
                  key={selectedPlanet.id}
                  className="relative z-10 animate-[fadeIn_0.5s_ease-out]"
                >

                  <div className="mb-10 flex items-center justify-between">

                    <span className="rounded-full border border-[#719AFF]/30 bg-[#0043FE]/20 px-4 py-2 text-xs font-black tracking-wider text-[#AFC9FF]">
                      {selectedPlanet.english}
                    </span>

                    <span className="flex items-center gap-2 text-xs font-bold text-[#AFC9FF]">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-[#719AFF] shadow-[0_0_12px_#719AFF]" />
                      EXPLORE WORLD
                    </span>

                  </div>

                  <h3 className="text-3xl font-black text-white md:text-4xl">
                    عالم {selectedPlanet.name}
                  </h3>

                  <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#0043FE] via-[#4D9CFF] to-[#A78BFF]" />

                  <p className="mt-7 max-w-lg text-base leading-9 text-white/75 md:text-lg">
                    {selectedPlanet.description}
                  </p>

                  <div className="mt-10 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md">

                    <div>
                      <p className="text-xs font-medium text-white/55">
                        محتوى هذا العالم
                      </p>

                      <p className="mt-2 text-2xl font-black text-white md:text-3xl">
                        {selectedPlanet.count}
                      </p>
                    </div>

                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#719AFF]/25 bg-gradient-to-br from-[#174B9B]/70 to-[#102A56]/80 text-3xl text-[#AFC9FF] shadow-[0_0_30px_rgba(0,67,254,0.25)]">
                      <span className="absolute inset-2 rounded-xl border border-white/10" />
                      <span className="relative">✦</span>
                    </div>

                  </div>

                  <Link
                    to={`/courses?category=${encodeURIComponent(selectedPlanet.name)}`}
                    className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl border border-white/20 bg-gradient-to-r from-[#0043FE] via-[#245BD9] to-[#6253D9] px-6 py-4 font-bold text-white shadow-[0_10px_35px_rgba(0,67,254,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_45px_rgba(0,100,255,0.45)]"
                  >
                    استكشف دورات {selectedPlanet.name}
                    <span className="text-xl">←</span>
                  </Link>

                </div>
              )}

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default LearningUniverse
