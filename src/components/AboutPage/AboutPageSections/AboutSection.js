import React from "react";

const AboutSection = () => {
  return (
    <>
      <section className="pt-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-center">
            <div className="lg:w-1/2 lg:pr-8">
              <img
                className="w-full h-auto lg:max-w-md mx-auto"
                src="https://cdn.dribbble.com/users/5112840/screenshots/18309779/media/0e25205a743b03bcd3db3c1927d4ddfe.gif"
                alt=" "
              />
            </div>
            <div className="lg:w-1/2 lg:pl-8">
              <div className="max-w-lg mx-auto text-center lg:text-left">
                <h2 className="text-4xl font-bold mb-4 text-gray-800">
                  About TEKSI
                </h2>
                <p className="text-lg text-gray-700">
                  TEKSI is a leading cab booking service dedicated to providing
                  reliable transportation solutions to our customers. Since our
                  inception, we have been committed to excellence in service and
                  customer satisfaction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutSection;
