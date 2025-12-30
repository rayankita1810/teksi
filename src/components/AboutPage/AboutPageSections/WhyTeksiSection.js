import React from "react";
const reasons = [
  {
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2BbDjLdUA_uBmh0ZoJWZ-YOAYGXD-wMWHy0W01ozhTLLnd61TAvpCmibmkw&s",
    title: "Luxury Vehicles",
    text: "Enjoy a comfortable ride in our modern and luxurious vehicles.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/5351/5351256.png",
    title: "Punctuality",
    text: "Timely pickups and drop-offs to your destination.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/4926/4926149.png",
    title: "Safety First",
    text: "Adherence to strict safety measures for a secure journey.",
  },
  {
    icon: "https://media.istockphoto.com/id/948487346/vector/open-24-7-24-hours-seven-days-a-week-sign.jpg?s=612x612&w=0&k=20&c=0QbQksMX8UHi3LH6k6ue1_1FOa64rfyVyjpr7UOpsSI=",
    title: "24/7 Availability",
    text: "Round-the-clock availability for your transportation needs.",
  },
];

const WhyTeksiSection = () => {
  return (
    <>
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Image */}
            <div className="md:order-2">
              <img
                className="w-full h-auto rounded-lg"
                src="https://neetable.com/img/solutions/taxi-booking-app-development/taxi-booking-banner.png"
                alt="Office Workers Celebrating Project Success"
              />
            </div>
            {/* Reasons */}
            <div className="md:order-1">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-4 text-gray-800">
                  Why Choose TEKSI?
                </h2>
                <p className="text-lg text-gray-700 mb-12">
                  There are many reasons to choose TEKSI for your transportation
                  needs. From our fleet of luxury vehicles to our commitment to
                  punctuality and safety, we strive to exceed your expectations
                  at every turn.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {reasons.map((reason) => (
                    <div className="flex items-center shadow-md p-6 hover:bg-gray-100 transition duration-300 ease-in-out">
                      <img
                        src={reason.icon}
                        alt={reason.title}
                        className="w-12 h-12 mr-4"
                      />
                      <div>
                        <h3 className="text-xl font-semibold mb-2">
                          {reason.title}
                        </h3>
                        <p className="text-gray-700">{reason.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyTeksiSection;
