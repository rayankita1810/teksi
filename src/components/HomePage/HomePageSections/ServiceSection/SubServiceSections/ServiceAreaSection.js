import React from "react";
import Map from "../../../../../assets/Map.png";
const ServiceAreaSection = () => {
  return (
    <>
      <section className="py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">
            Looking for a car? We welcome you!
          </h1>
          <h3 className="text-md text-gray-600 mb-6">
            TEKSI operates in Hyderabad, serving both locals and visitors alike.
            Check out our service area map to see where we can take you.
          </h3>
          <img className="rounded-xl object-cover shadow-md" src={Map} alt="Hyderabad Map" />
        </div>
      </section>
    </>
  );
};

export default ServiceAreaSection;
