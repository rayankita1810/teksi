import React from "react";
import ReactSlick from "./ReactSlick";
import ReactSlickMob from "./ReactSlickMob";
import ReactSlickTab from "./ReactSlickTab";

const TestimonialSection = () => {
  return (
    <>
      <section className="py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">What Our Customers Say</h1>
          <h3 className="text-md text-gray-600 mb-6">
            Hear from our satisfied customers about their experiences with TEKSI
          </h3>
          <div className="block md:hidden">
            <ReactSlickMob />
          </div>
          <div className="hidden md:block lg:hidden">
            <ReactSlickTab />
          </div>
          <div className="hidden lg:block">
            <ReactSlick />
          </div>
          
        </div>
      </section>
    </>
  );
};

export default TestimonialSection;
