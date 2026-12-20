
import { Link } from 'react-router-dom'
import courses from '../../data/courses'

const categories = [
  {
    name: 'التصميم',
    subtitle: 'Design & Creativity',
    symbol: '✳',
    description: 'حوّلي أفكارك إلى تجارب بصرية استثنائية.',
    background: 'from-[#E6F0FF] to-[#C5D9FF]',
    symbolColor: 'text-[#0043FE]',
    number: '01',
  },
  {
    name: 'البرمجة',
    subtitle: 'Programming',
    symbol: '</>',
    description: 'ابني مهاراتك واصنعي حلولاً رقمية مبتكرة.',
    background: 'from-[#102A56] to-[#0043FE]',
    symbolColor: 'text-white',
    number: '02',
  },
  {
    name: 'التسويق',
    subtitle: 'Digital Marketing',
    symbol: '↗',
    description: 'تعلّمي كيف تصنعين حضوراً رقمياً مؤثراً.',
    background: 'from-[#DCE8FF] to-[#A9C6FF]',
    symbolColor: 'text-[#102A56]',
    number: '03',
  },
  {
    name: 'التقنية',
    subtitle: 'Technology',
    symbol: '⌘',
    description: 'اكتشفي عالم التقنية ومهارات المستقبل.',
    background: 'from-[#DCEBFF] to-[#B7D1FF]',
    symbolColor: 'text-[#0043FE]',
    number: '04',
  },
]

function Categories() {
  return (
    <section className="relative overflow-hidden bg-[#F4F6FA] px-6 py-24 md:px-10 lg:px-16">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#0043FE]/5 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#8DB4FF]/20 blur-[110px]" />

      <div className="relative mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-14 text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#0043FE]/10 bg-white px-4 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#0043FE]" />
            <span className="text-sm font-bold text-[#0043FE]">
              اكتشفي مجالك المفضل
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-tight text-[#102A56] md:text-5xl">
            تعلّم في المجال الذي
            <span className="relative mx-2 inline-block text-[#0043FE]">
              يلهمك
              <span className="absolute -bottom-1 right-0 h-1.5 w-full rounded-full bg-[#0043FE]/15" />
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[620px] text-lg leading-[1.9] text-[#64748B]">
            اختاري المجال الذي يثير شغفك، واكتشفي مجموعة من الدورات
            المصممة لتساعدك على تطوير مهاراتك وصناعة مستقبلك.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">

          {categories.map((category) => {
            const count = courses.filter(
              (course) => course.category === category.name
            ).length

            return (
              <Link
                key={category.name}
                to={`/courses?category=${encodeURIComponent(category.name)}`}
                className="group relative overflow-hidden rounded-[28px] border border-white/80 bg-white p-3 shadow-[0_12px_35px_rgba(16,42,86,0.05)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(16,42,86,0.12)]"
              >

                {/* Category Visual */}
                <div
                  className={`relative flex h-[190px] items-center justify-center overflow-hidden rounded-[21px] bg-gradient-to-br ${category.background}`}
                >

                  {/* Decorative Circles */}
                  <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/30 transition-transform duration-700 group-hover:scale-125" />

                  <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full border border-white/30 transition-transform duration-700 group-hover:scale-125" />

                  <div className="absolute right-8 top-8 h-3 w-3 rounded-full bg-white/70" />

                  <div className="absolute bottom-8 left-10 h-2 w-2 rounded-full bg-white/70" />

                  {/* Main Symbol */}
                  <span
                    className={`relative z-10 text-[76px] font-black tracking-tighter drop-shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 ${category.symbolColor}`}
                  >
                    {category.symbol}
                  </span>

                  {/* Category Number */}
                  <span className="absolute bottom-5 right-5 text-xs font-extrabold tracking-[3px] text-white/70">
                    {category.number} / NEXORA
                  </span>

                </div>

                {/* Category Information */}
                <div className="px-4 pb-4 pt-5">

                  <div className="flex items-center justify-between gap-3">

                    <div>
                      <h3 className="text-2xl font-extrabold text-[#102A56] transition-colors duration-300 group-hover:text-[#0043FE]">
                        {category.name}
                      </h3>

                      <p className="mt-1 text-xs font-bold tracking-wide text-[#94A3B8]">
                        {category.subtitle}
                      </p>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E6F0FF] text-xl text-[#0043FE] transition-all duration-300 group-hover:-translate-x-1 group-hover:bg-[#0043FE] group-hover:text-white">
                      ←
                    </span>

                  </div>

                  <p className="mt-4 min-h-[48px] text-sm leading-7 text-[#64748B]">
                    {category.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#EDF1F7] pt-4">

                    <span className="text-sm font-bold text-[#64748B]">
                      الدورات المتاحة
                    </span>

                    <span className="rounded-full bg-[#E6F0FF] px-3 py-1.5 text-sm font-extrabold text-[#0043FE]">
                      {count} دورات
                    </span>

                  </div>

                </div>

              </Link>
            )
          })}

        </div>

      </div>
    </section>
  )
}

export default Categories
