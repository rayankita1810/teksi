import React from "react";

const OurServicesSection = () => {
  const services = [
    {
      imgSrc:
        "https://i.pinimg.com/originals/c8/2c/8c/c82c8c4ff9352c4d2e559c35f21719ad.gif",
      title: "Airport Transfers",
      description: "Reliable and comfortable airport transfer services.",
    },
    {
      imgSrc:
        "https://cdn.dribbble.com/users/992933/screenshots/4608688/car_loop.gif",
      title: "City Tours",
      description: "Explore the city's landmarks and attractions.",
    },
    {
      imgSrc:
        "https://cdn.dribbble.com/users/515394/screenshots/5084521/car_loop_4x3.gif",
      title: "Business Meetings",
      description: "Arrive at your business meetings in style and comfort.",
    },
  ];

  return (
    <>
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-8">
            Explore Our Services
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg transition duration-300 ease-in-out transform hover:shadow-xl">
                <div className="overflow-hidden rounded-t-lg">
                  <img
                    src={service.imgSrc}
                    alt={service.title}
                    className="w-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h2 className="text-xl font-bold mb-2">{service.title}</h2>
                  <p className="text-gray-700">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default OurServicesSection;
