
function UniverseTransition() {
  return (
    <section className="relative isolate h-48 overflow-hidden bg-[#F4F6FA] md:h-56">

      {/* Deep Navy to Soft Light Gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#050D25_0%,#060F29_28%,#091630_48%,#172D50_65%,#526F9D_80%,#B8C8DF_92%,#F4F6FA_100%)]" />

      {/* Very Soft Blue Atmosphere */}
      <div
        data-aos="zoom-in"
        data-aos-duration="1600"
        className="absolute left-1/2 top-1/3 h-24 w-[65%] -translate-x-1/2 rounded-full bg-[#315B9A]/10 blur-[80px]"
      />

      {/* Subtle Floating Particles */}
      <div
        data-aos="fade-down"
        data-aos-duration="1200"
        data-aos-delay="200"
        className="absolute left-[22%] top-12 h-1.5 w-1.5 animate-pulse rounded-full bg-[#B8D5FF]/70 shadow-[0_0_12px_3px_rgba(141,183,255,0.3)]"
      />

      <div
        data-aos="fade-down"
        data-aos-duration="1400"
        data-aos-delay="450"
        className="absolute right-[25%] top-20 h-1 w-1 animate-pulse rounded-full bg-white/70 shadow-[0_0_10px_3px_rgba(255,255,255,0.3)]"
      />

      <div
        data-aos="fade-up"
        data-aos-duration="1300"
        data-aos-delay="650"
        className="absolute left-[68%] top-8 h-1 w-1 rounded-full bg-[#8DB7FF]/60"
      />

    </section>
  )
}

export default UniverseTransition


