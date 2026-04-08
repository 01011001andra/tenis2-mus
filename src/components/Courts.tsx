import Image from "next/image";

const courts = [
  {
    name: "Hard Court",
    surface: "Acrylic",
    count: "6 Courts",
    color: "#2563EB",
    available: "3 Available Today",
    features: ["Floodlights", "Line Sensors", "Seating Area"],
  },
  {
    name: "Clay Court",
    surface: "Red Clay",
    count: "4 Courts",
    color: "#C2410C",
    available: "2 Available Today",
    features: ["Irrigation System", "Wind Screens", "Coach Station"],
  },
  {
    name: "Indoor Court",
    surface: "Synthetic",
    count: "2 Courts",
    color: "#16A34A",
    available: "1 Available Today",
    features: ["Climate Control", "LED Lighting", "Sound Insulation"],
  },
];

const timeSlots = [
  { time: "06:00", status: "booked" },
  { time: "07:00", status: "available" },
  { time: "08:00", status: "available" },
  { time: "09:00", status: "booked" },
  { time: "10:00", status: "available" },
  { time: "11:00", status: "booked" },
  { time: "12:00", status: "available" },
  { time: "13:00", status: "available" },
];

export default function Courts() {
  return (
    <section id="courts" className="section-padding bg-white relative">
      {/* Section Header */}
      <div className="section-container">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-red-600 text-xs font-body font-600 uppercase tracking-[0.2em] mb-4">
            <span className="w-8 h-[2px] bg-red-600 rounded-full" />
            Our Facilities
            <span className="w-8 h-[2px] bg-red-600 rounded-full" />
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-800 text-gray-900 mb-4">
            WORLD-CLASS{" "}
            <span className="text-red-600">COURTS</span>
          </h2>
          <p className="text-gray-500 font-body text-lg max-w-2xl mx-auto">
            From professional hard courts to premium clay surfaces, every detail
            is designed for peak performance.
          </p>
        </div>

        {/* Courts Image + Booking */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl group">
            <Image
              src="/tennis-courts.png"
              alt="Aerial view of Ace Tennis Club courts"
              width={640}
              height={420}
              className="w-full h-[300px] sm:h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-white font-heading text-2xl font-700 uppercase">
                12 Premium Courts
              </h3>
              <p className="text-gray-300 text-sm font-body mt-1">
                Hard, Clay & Indoor surfaces available
              </p>
            </div>
          </div>

          {/* Quick Booking Preview */}
          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-heading text-xl font-700 text-gray-900 uppercase">
                Today&apos;s Availability
              </h3>
              <span className="text-xs font-body font-500 text-gray-400 uppercase tracking-wide">
                April 9, 2026
              </span>
            </div>

            {/* Time Slots */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {timeSlots.map((slot) => (
                <button
                  key={slot.time}
                  className={`py-3 rounded-xl text-sm font-body font-500 transition-all duration-200 cursor-pointer ${
                    slot.status === "available"
                      ? "bg-white border border-green-200 text-green-700 hover:bg-green-50 hover:border-green-300 hover:shadow-sm"
                      : "bg-gray-100 text-gray-400 border border-gray-100 cursor-not-allowed"
                  }`}
                  disabled={slot.status === "booked"}
                >
                  {slot.time}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-red-600 text-white font-heading font-600 uppercase tracking-wide rounded-xl cursor-pointer transition-all duration-200 hover:bg-red-700 hover:shadow-lg"
            >
              Book a Court
              <svg
                className="w-4 h-4"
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
          </div>
        </div>

        {/* Court Types */}
        <div className="grid md:grid-cols-3 gap-6">
          {courts.map((court) => (
            <div
              key={court.name}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-gray-200 hover:-translate-y-1"
            >
              {/* Color Bar */}
              <div
                className="h-1.5 w-full"
                style={{ backgroundColor: court.color }}
              />

              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-heading text-xl font-700 text-gray-900 uppercase">
                      {court.name}
                    </h3>
                    <p className="text-sm text-gray-500 font-body mt-0.5">
                      {court.surface} · {court.count}
                    </p>
                  </div>
                  <span
                    className="mt-1 flex items-center gap-1.5 text-xs font-body font-500 px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: `${court.color}15`,
                      color: court.color,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: court.color }}
                    />
                    {court.available}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-2">
                  {court.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-gray-600 font-body"
                    >
                      <svg
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: court.color }}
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
