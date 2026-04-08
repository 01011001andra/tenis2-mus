import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-tennis.png"
          alt="Tennis player in action on the court"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Decorative Court Lines */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-yellow-400 to-red-600 z-10" />

      {/* Content */}
      <div className="relative z-10 section-container w-full pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="animate-fade-in-up opacity-0 animation-delay-100">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-red-600/20 backdrop-blur-sm border border-red-500/30 rounded-full text-red-300 text-xs font-body font-500 uppercase tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              Premier Tennis Experience
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="animate-fade-in-up opacity-0 animation-delay-200 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-900 text-white leading-[0.9] mb-6">
            ELEVATE
            <br />
            YOUR{" "}
            <span className="text-gradient-primary bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
              GAME
            </span>
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up opacity-0 animation-delay-300 text-lg sm:text-xl text-gray-300 font-body font-300 leading-relaxed max-w-xl mb-10">
            World-class courts, elite coaching, and a thriving community.
            Whether you&apos;re a beginner or a competitive player, Ace Tennis
            Club is your home on the court.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up opacity-0 animation-delay-400 flex flex-wrap gap-4">
            <a
              href="#membership"
              className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 text-white font-heading font-600 text-lg uppercase tracking-wide rounded-xl cursor-pointer transition-all duration-200 hover:bg-red-700 hover:shadow-xl hover:shadow-red-600/20"
            >
              Become a Member
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#courts"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-heading font-600 text-lg uppercase tracking-wide rounded-xl cursor-pointer transition-all duration-200 hover:bg-white/20"
            >
              Book a Court
            </a>
          </div>

          {/* Stats Row */}
          <div className="animate-fade-in-up opacity-0 animation-delay-500 mt-16 grid grid-cols-3 gap-8 max-w-md">
            {[
              { value: "12", label: "Courts" },
              { value: "2K+", label: "Members" },
              { value: "15+", label: "Years" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-heading font-800 text-white leading-none">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-400 font-body font-500 uppercase tracking-widest mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-in-up opacity-0 animation-delay-700">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] text-gray-400 font-body font-500 uppercase tracking-[0.2em]">
            Scroll
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-gray-400/40 flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-gray-400/60 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
