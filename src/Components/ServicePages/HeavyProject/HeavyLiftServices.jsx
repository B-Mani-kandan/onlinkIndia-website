export default function HeavyLiftServices() {
  const services = [
    {
      title: "HEAVY CARGO TRANSPORTATION",
      desc: "We transport oversized and heavy cargo safely and efficiently, ensuring timely delivery with full compliance.",
      icon: "🚛",
      highlight: false,
    },
    {
      title: "CRANE & LIFTING OPERATIONS",
      desc: "High-capacity cranes and expert operators deliver safe and precise lifting for construction and industry projects.",
      icon: "🏗️",
      highlight: false,
    },
    {
      title: "PROJECT LOGISTICS",
      desc: "Complete logistics support from route planning to permits and execution for smooth heavy lift operations.",
      icon: "📦",
      highlight: false,
    },
    {
      title: "ENGINEERING & ROUTE SURVEY",
      desc: "We design safe lifting and transport strategies with detailed surveys and engineering studies.",
      icon: "🛣️",
      highlight: false,
    },
    {
      title: "MAINTENANCE & SUPPORT",
      desc: "Ongoing inspection, repair, and proactive support to extend equipment life and minimize downtime.",
      icon: "🔧",
      highlight: true,
    },
  ];

  return (
    <section className="py-16 px-6 lg:px-20">
      <div className="mb-4">
        <h4 className="font-bold text-sm tracking-wide font-serif heavy-services-scroll">
          01. Our Services
        </h4>
      </div>
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12">
        <div>
          <h2
            data-aos="fade-right"
            className="text-4xl font-extrabold font-serif leading-tight"
          >
            Our <span className="text-[#16a3e6]">Comprehensive</span> <br />
            <span className="text-[#16a3e6]">Heavy Lift</span> Services
          </h2>
        </div>
        <div className="max-w-xl mt-6 lg:mt-0">
          <p data-aos="fade-up" className="text-gray-600 mb-2">
            From heavy cargo transport to on-site installation, our services
            cover every stage of your project with safety and efficiency.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className={`relative p-6 transition-all duration-300 transform hover:scale-105 ${
              service.highlight
                ? "bg-[#16a3e6] text-white"
                : "bg-gray-100 text-gray-800 hover:bg-[#16a3e6] hover:text-white"
            } clip-corner`}
          >
            <div className="mb-6 mt-3 inline-block rounded text-3xl">
              {service.icon}
            </div>
            <h3 className="text-lg font-bold leading-loose mb-3">
              {service.title}
            </h3>
            <p className="text-sm leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
