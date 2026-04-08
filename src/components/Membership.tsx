const plans = [
  {
    name: "Rally",
    tagline: "For casual players",
    price: "49",
    period: "month",
    description: "Perfect for players who enjoy recreational tennis on weekends.",
    features: [
      { text: "4 court hours/month", included: true },
      { text: "Access to hard courts", included: true },
      { text: "Guest passes (2/month)", included: true },
      { text: "Locker room access", included: true },
      { text: "Group lessons", included: false },
      { text: "Priority booking", included: false },
      { text: "Fitness center", included: false },
    ],
    color: "#475569",
    popular: false,
  },
  {
    name: "Match Point",
    tagline: "Most popular choice",
    price: "99",
    period: "month",
    description:
      "Ideal for regular players who want coaching and premium facilities.",
    features: [
      { text: "12 court hours/month", included: true },
      { text: "All court surfaces", included: true },
      { text: "Guest passes (4/month)", included: true },
      { text: "Locker room + sauna", included: true },
      { text: "Weekly group lessons", included: true },
      { text: "Priority booking", included: true },
      { text: "Fitness center", included: false },
    ],
    color: "#DC2626",
    popular: true,
  },
  {
    name: "Grand Slam",
    tagline: "For serious competitors",
    price: "179",
    period: "month",
    description:
      "The ultimate membership for dedicated players seeking excellence.",
    features: [
      { text: "Unlimited court hours", included: true },
      { text: "All court surfaces", included: true },
      { text: "Unlimited guest passes", included: true },
      { text: "Full wellness suite", included: true },
      { text: "Private coaching (2/mo)", included: true },
      { text: "Priority booking", included: true },
      { text: "Fitness center + pool", included: true },
    ],
    color: "#FBBF24",
    popular: false,
  },
];

export default function Membership() {
  return (
    <section id="membership" className="section-padding bg-gray-50 relative">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-red-600 text-xs font-body font-600 uppercase tracking-[0.2em] mb-4">
            <span className="w-8 h-[2px] bg-red-600 rounded-full" />
            Membership
            <span className="w-8 h-[2px] bg-red-600 rounded-full" />
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-800 text-gray-900 mb-4">
            CHOOSE YOUR{" "}
            <span className="text-red-600">PLAN</span>
          </h2>
          <p className="text-gray-500 font-body text-lg max-w-2xl mx-auto">
            Flexible membership options designed to fit every lifestyle and
            playing frequency.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative group rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 ${
                plan.popular
                  ? "bg-white shadow-xl border-2 border-red-500 hover:shadow-2xl"
                  : "bg-white shadow-md border border-gray-100 hover:shadow-xl hover:border-gray-200"
              }`}
            >
              {/* Popular Ribbon */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-red-500 to-yellow-400" />
              )}

              <div className="p-6 sm:p-8">
                {/* Header */}
                <div className="mb-6">
                  {plan.popular && (
                    <span className="inline-block px-3 py-1 bg-red-50 text-red-600 text-[10px] font-body font-600 uppercase tracking-wider rounded-full mb-3">
                      Best Value
                    </span>
                  )}
                  <h3
                    className="font-heading text-2xl font-800 uppercase"
                    style={{ color: plan.color }}
                  >
                    {plan.name}
                  </h3>
                  <p className="text-sm text-gray-500 font-body mt-1">
                    {plan.tagline}
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-sm text-gray-400 font-body">$</span>
                  <span className="text-5xl font-heading font-900 text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-sm text-gray-400 font-body">
                    /{plan.period}
                  </span>
                </div>
                <p className="text-sm text-gray-500 font-body mb-8">
                  {plan.description}
                </p>

                {/* Divider */}
                <div className="h-px bg-gray-100 mb-6" />

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li
                      key={feature.text}
                      className="flex items-center gap-3 text-sm font-body"
                    >
                      {feature.included ? (
                        <svg
                          className="w-5 h-5 flex-shrink-0 text-green-500"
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
                      ) : (
                        <svg
                          className="w-5 h-5 flex-shrink-0 text-gray-300"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      )}
                      <span
                        className={
                          feature.included ? "text-gray-700" : "text-gray-400"
                        }
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`flex items-center justify-center w-full py-3.5 font-heading font-600 uppercase tracking-wide rounded-xl cursor-pointer transition-all duration-200 ${
                    plan.popular
                      ? "bg-red-600 text-white hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/20"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Get Started
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-gray-400 font-body mt-8">
          All plans include free cancellation within the first 14 days. No
          long-term contracts required.
        </p>
      </div>
    </section>
  );
}
