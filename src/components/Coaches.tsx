const coaches = [
  {
    name: "Marcus Chen",
    title: "Head Coach",
    specialty: "Serve & Volley Specialist",
    experience: "18 years",
    certifications: "ATP Licensed, USPTA Elite Professional",
    bio: "Former ATP tour player with Grand Slam experience. Specializes in developing powerful serve techniques and net-play strategies.",
    achievements: ["ATP Tour Veteran", "50+ Students Ranked", "National Coach Award"],
    initials: "MC",
    accentColor: "#DC2626",
  },
  {
    name: "Sofia Petrova",
    title: "Performance Coach",
    specialty: "Baseline Strategy & Movement",
    experience: "14 years",
    certifications: "WTA Certified, Sports Science MSc",
    bio: "Combines sports science with elite coaching to optimize court coverage, footwork patterns, and baseline consistency.",
    achievements: ["WTA Tour Experience", "Sports Science Expert", "Movement Specialist"],
    initials: "SP",
    accentColor: "#2563EB",
  },
  {
    name: "James Okafor",
    title: "Junior Development Coach",
    specialty: "Youth Programs & Talent ID",
    experience: "10 years",
    certifications: "ITF Level 3, Child Development Certified",
    bio: "Passionate about nurturing young talent. Has guided 12 juniors to national rankings through patient, skill-focused coaching.",
    achievements: ["12 Nationally Ranked Juniors", "Youth Excellence Award", "ITF Certified"],
    initials: "JO",
    accentColor: "#16A34A",
  },
  {
    name: "Elena Martinez",
    title: "Fitness & Conditioning Coach",
    specialty: "Athletic Performance",
    experience: "12 years",
    certifications: "NSCA-CSCS, Tennis-Specific Conditioning",
    bio: "Designs sport-specific conditioning programs that build explosive power, agility, and endurance for competitive players.",
    achievements: ["Pro Athlete Trainer", "Injury Prevention Expert", "Conditioning Specialist"],
    initials: "EM",
    accentColor: "#FBBF24",
  },
];

export default function Coaches() {
  return (
    <section id="coaches" className="section-padding bg-white relative">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-red-600 text-xs font-body font-600 uppercase tracking-[0.2em] mb-4">
            <span className="w-8 h-[2px] bg-red-600 rounded-full" />
            Expert Team
            <span className="w-8 h-[2px] bg-red-600 rounded-full" />
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-800 text-gray-900 mb-4">
            MEET YOUR{" "}
            <span className="text-red-600">COACHES</span>
          </h2>
          <p className="text-gray-500 font-body text-lg max-w-2xl mx-auto">
            Certified professionals with decades of competitive and coaching
            experience, dedicated to unlocking your full potential.
          </p>
        </div>

        {/* Coach Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coaches.map((coach) => (
            <div
              key={coach.name}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-gray-200 hover:-translate-y-1"
            >
              {/* Avatar Section */}
              <div
                className="relative h-52 flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${coach.accentColor}08, ${coach.accentColor}15)`,
                }}
              >
                {/* Initials Avatar */}
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${coach.accentColor}, ${coach.accentColor}CC)`,
                  }}
                >
                  <span className="text-white font-heading text-2xl font-800">
                    {coach.initials}
                  </span>
                </div>

                {/* Experience Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full shadow-sm">
                  <span className="text-[10px] font-body font-600 text-gray-700 uppercase tracking-wide">
                    {coach.experience}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-heading text-xl font-700 text-gray-900 uppercase leading-tight">
                  {coach.name}
                </h3>
                <p
                  className="text-sm font-body font-600 uppercase tracking-wide mt-0.5"
                  style={{ color: coach.accentColor }}
                >
                  {coach.title}
                </p>
                <p className="text-xs text-gray-500 font-body mt-1 mb-4">
                  {coach.specialty}
                </p>

                <p className="text-sm text-gray-600 font-body leading-relaxed mb-4">
                  {coach.bio}
                </p>

                {/* Achievement Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {coach.achievements.map((achievement) => (
                    <span
                      key={achievement}
                      className="px-2 py-1 text-[10px] font-body font-500 rounded-md bg-gray-50 text-gray-600 border border-gray-100"
                    >
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
