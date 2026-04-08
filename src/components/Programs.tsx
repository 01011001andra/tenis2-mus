const programs = [
  {
    level: "Beginner",
    title: "Foundation Program",
    description:
      "Master the fundamentals of tennis with structured lessons covering grip, stance, basic strokes, and court positioning.",
    schedule: "Mon, Wed, Fri",
    time: "09:00 – 10:30",
    duration: "8 Weeks",
    price: "$199",
    features: [
      "Racket handling basics",
      "Forehand & backhand",
      "Serve introduction",
      "Rally practice",
      "Match etiquette",
    ],
    color: "#16A34A",
    iconPath:
      "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25",
  },
  {
    level: "Intermediate",
    title: "Performance Academy",
    description:
      "Take your game to the next level with advanced stroke mechanics, tactical play, and competitive match strategies.",
    schedule: "Tue, Thu, Sat",
    time: "10:00 – 12:00",
    duration: "12 Weeks",
    price: "$349",
    features: [
      "Advanced topspin & slice",
      "Net play tactics",
      "Serve & volley drills",
      "Match simulation",
      "Video analysis",
    ],
    color: "#DC2626",
    iconPath:
      "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
    popular: true,
  },
  {
    level: "Advanced",
    title: "Elite Competition",
    description:
      "Train like a pro with intensive programs focused on tournament preparation, physical conditioning, and mental toughness.",
    schedule: "Mon – Sat",
    time: "07:00 – 11:00",
    duration: "16 Weeks",
    price: "$599",
    features: [
      "Tournament prep",
      "Physical conditioning",
      "Mental game coaching",
      "Pro sparring sessions",
      "Performance analytics",
    ],
    color: "#FBBF24",
    iconPath:
      "M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.003 6.003 0 01-5.54 0",
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      className="section-padding relative overflow-hidden"
      style={{ background: "#0B1120" }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-yellow-400 text-xs font-body font-600 uppercase tracking-[0.2em] mb-4">
            <span className="w-8 h-[2px] bg-yellow-400 rounded-full" />
            Training Programs
            <span className="w-8 h-[2px] bg-yellow-400 rounded-full" />
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-800 text-white mb-4">
            FIND YOUR{" "}
            <span className="text-red-500">LEVEL</span>
          </h2>
          <p className="text-gray-400 font-body text-lg max-w-2xl mx-auto">
            Structured programs for every stage of your tennis journey. From
            first-time players to tournament competitors.
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {programs.map((program) => (
            <div
              key={program.title}
              className={`relative group bg-white/5 backdrop-blur-sm border rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                program.popular
                  ? "border-red-500/40 hover:border-red-500/60"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              {/* Popular Badge */}
              {program.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 bg-red-600 text-white text-[10px] font-body font-600 uppercase tracking-wider rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-6 sm:p-8">
                {/* Icon + Level */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${program.color}20` }}
                  >
                    <svg
                      className="w-6 h-6"
                      style={{ color: program.color }}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d={program.iconPath}
                      />
                    </svg>
                  </div>
                  <div>
                    <span
                      className="text-xs font-body font-600 uppercase tracking-wider"
                      style={{ color: program.color }}
                    >
                      {program.level}
                    </span>
                    <h3 className="font-heading text-xl font-700 text-white uppercase leading-tight">
                      {program.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm font-body leading-relaxed mb-6">
                  {program.description}
                </p>

                {/* Schedule Info */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="text-center py-2 bg-white/5 rounded-lg">
                    <div className="text-[10px] text-gray-500 font-body uppercase tracking-wide">
                      Days
                    </div>
                    <div className="text-xs text-white font-body font-500 mt-0.5">
                      {program.schedule}
                    </div>
                  </div>
                  <div className="text-center py-2 bg-white/5 rounded-lg">
                    <div className="text-[10px] text-gray-500 font-body uppercase tracking-wide">
                      Time
                    </div>
                    <div className="text-xs text-white font-body font-500 mt-0.5">
                      {program.time}
                    </div>
                  </div>
                  <div className="text-center py-2 bg-white/5 rounded-lg">
                    <div className="text-[10px] text-gray-500 font-body uppercase tracking-wide">
                      Length
                    </div>
                    <div className="text-xs text-white font-body font-500 mt-0.5">
                      {program.duration}
                    </div>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-8">
                  {program.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-gray-300 font-body"
                    >
                      <svg
                        className="w-4 h-4 flex-shrink-0 text-green-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price + CTA */}
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-3xl font-heading font-800 text-white">
                      {program.price}
                    </span>
                    <span className="text-sm text-gray-500 font-body ml-1">
                      / program
                    </span>
                  </div>
                  <a
                    href="#contact"
                    className={`px-6 py-2.5 font-heading font-600 text-sm uppercase tracking-wide rounded-xl cursor-pointer transition-all duration-200 ${
                      program.popular
                        ? "bg-red-600 text-white hover:bg-red-700"
                        : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                    }`}
                  >
                    Enroll
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
