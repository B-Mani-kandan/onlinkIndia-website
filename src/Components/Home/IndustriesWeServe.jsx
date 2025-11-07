const IndustriesWeServe = () => {
  return (
    <div className="px-6 py-16 md:px-20 mt-10 md:mb-20">
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto  AboutContent">
        <div data-aos="fade-up">
          <h2 className="text-5xl text-[#04568c] font-bold font-serif leading-snug  mt-4">
            Tailored Logistics
            <br />
            Solution For <br />
            Every Industry
          </h2>
        </div>
        <div data-aos="fade-right" className="space-y-10">
          <div className="pt-8">
            <p className="text-gray-500 text-xl">
              We serve a wide range of industries, each with its own unique
              logistics challenges and compliance requirements. Our expertise
              spans manufacturing, automotive, pharmaceuticals, retail,
              e-commerce, and infrastructure sectors. For each industry, we
              design tailored logistics strategies that ensure timely
              deliveries, regulatory compliance, and cost efficiency.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustriesWeServe;
