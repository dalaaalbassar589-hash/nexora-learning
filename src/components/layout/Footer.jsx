
import { Link } from 'react-router-dom'
import nexoraIcon from '../../assets/images/nexora-icon.png'

const footerLinks = [
  { title: 'الرئيسية', to: '/' },
  { title: 'الدورات', to: '/courses' },
  { title: 'من نحن', to: '/about' },
]

const learningLinks = [
  'التصميم',
  'البرمجة',
  'التسويق',
  'التقنية',
]

function SocialIcon({ type }) {
  if (type === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
      </svg>
    )
  }

  if (type === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.8-.1-1.6-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M5.2 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM3.6 9h3.2v11.4H3.6V9Zm5.3 0H12v1.6h.1c.5-.9 1.5-1.9 3.3-1.9 3.5 0 4.1 2.3 4.1 5.2v6.5h-3.2v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v5.9H8.9V9Z" />
    </svg>
  )
}

const socialLinks = [
  { name: 'Instagram', type: 'instagram', url: 'https://www.instagram.com/' },
  { name: 'Facebook', type: 'facebook', url: 'https://www.facebook.com/' },
  { name: 'LinkedIn', type: 'linkedin', url: 'https://www.linkedin.com/' },
]

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2 text-sm text-white/55 transition-all duration-300 hover:translate-x-[-5px] hover:text-[#8DB5FF]"
    >
      <span className="h-1 w-1 rounded-full bg-[#8DB5FF]/40 transition-all duration-300 group-hover:h-1.5 group-hover:w-1.5 group-hover:bg-[#8DB5FF]" />
      {children}
      <span className="text-[#8DB5FF] opacity-0 transition-all duration-300 group-hover:translate-x-[-3px] group-hover:opacity-100">
        ←
      </span>
    </Link>
  )
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050D25] px-5 pb-6 pt-10 text-white md:px-10 md:pt-12">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-[#0043FE]/12 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-72 w-72 rounded-full bg-[#0043FE]/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">

            <Link to="/" className="inline-flex items-center gap-4">
              <img
                src={nexoraIcon}
                alt="Nexora"
                className="h-[76px] w-[76px] object-contain drop-shadow-[0_0_15px_rgba(0,67,254,0.2)] md:h-[88px] md:w-[88px]"
              />

              <div>
                <h3 className="text-3xl font-extrabold tracking-wide text-white">
                  Nexora
                </h3>
                <p className="mt-1 text-[10px] font-semibold tracking-[2px] text-[#8DB5FF]">
                  LEARN BEYOND LIMITS
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-8 text-white/55">
              مساحة تعليمية تمنحك المعرفة والمهارات التي تحتاجها،
              لتتجاوز حدودك وتصنع مستقبلك بثقة.
            </p>

            {/* Social Media */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.type}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/65 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0043FE]/50 hover:bg-[#0043FE] hover:text-white hover:shadow-[0_8px_22px_rgba(0,67,254,0.3)]"
                >
                  <span className="transition-transform duration-300 group-hover:scale-110">
                    <SocialIcon type={social.type} />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 text-base font-bold text-white">
              روابط سريعة
            </h4>

            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <FooterLink to={link.to}>
                    {link.title}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Learning Fields */}
          <div>
            <h4 className="mb-6 text-base font-bold text-white">
              مجالات التعلّم
            </h4>

            <ul className="space-y-4">
              {learningLinks.map((link) => (
                <li key={link}>
                  <FooterLink to="/courses">
                    {link}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center md:flex-row md:text-right">

          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Nexora. جميع الحقوق محفوظة.
          </p>

          <p className="text-xs font-semibold tracking-[2px] text-[#8DB5FF]/70">
            LEARN BEYOND LIMITS
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer

