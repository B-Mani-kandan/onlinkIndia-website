import seaFreight from "../../../assets/Common/SeaFreight.webp";

const SeaFreightHome = () => {
  return (
    <section className="bg-white text-center px-6 md:px-12 py-16 mt-15">
      <h1 className="text-3xl md:text-6xl font-extrabold text-gray-900 font-serif leading-snug md:px-9 mb-6">
        <span className="text-[#16a3e6]">LCL </span>Consolidation at the{" "}
        <span className="text-[#16a3e6]">Center </span>
        of our <span className="text-[#16a3e6]">comprehensive </span>services
      </h1>
      {/* <p data-aos="zoom-in" className="text-gray-600 max-w-2xl mx-auto mb-8">
        Our Ocean Freight services represent the core of our operational
        expertise, with LCL Consolidation at the very center. Unlike standard
        freight forwarders who treat LCL as an add-on, we have built our
        reputation and global recognition on mastering the complexities and
        nuances of LCL shipping.
      </p> */}
      <div data-aos="fade-up" className="max-w-6xl mx-auto ">
        <img
          src={seaFreight}
          alt="Logistics ship"
          className="rounded-lg shadow-lg w-full  "
        />
      </div>
      <p className="text-gray-600 text-justify leading-relaxed mt-4 mb-4">
        Our Ocean Freight services represent the core of our operational
        expertise, with LCL Consolidation at the very center. Unlike standard
        freight forwarders who treat LCL as an add-on, we have built our
        reputation and global recognition on mastering the complexities and
        nuances of LCL shipping. We operate strategically located consolidation
        hubs in major port cities and inland gateways, enabling us to
        efficiently combine shipments from multiple clients into optimized
        containers. This not only maximizes space utilization but also
        significantly reduces shipping costs for our customers. Our Import LCL
        service ensures timely delivery of smaller shipments from global
        origins, while our Export LCL service connects your goods to virtually
        any destination worldwide with unmatched frequency and reliability.
        Weekly and bi-weekly sailings on key trade lanes guarantee consistency,
        and our strong carrier relationships secure the most competitive rates
        without compromising service quality.
      </p>
      <p className="text-gray-600 text-justify leading-relaxed mt-4 mb-4">
        What sets our LCL service apart is the depth of customization we offer.
        From tailored handling for specific commodities – such as automotive
        components, consumer electronics, or retail merchandise – to
        industry-specific consolidation strategies, we adapt every aspect of the
        process to suit the unique requirements of each shipment. Our end-to-end
        process covers cargo pickup, warehousing, customs clearance, container
        loading, ocean transport, deconsolidation, and last-mile delivery. With
        advanced tracking technology, clients have real-time visibility over
        their shipments at every stage, supported by proactive updates from our
        dedicated customer service teams. Through decades of refining our
        processes and investing in infrastructure, we have achieved a position
        as the global benchmark for LCL Consolidation, offering a combination of
        cost efficiency, speed, and reliability that is simply unmatched in the
        industry.
      </p>
    </section>
  );
};

export default SeaFreightHome;
