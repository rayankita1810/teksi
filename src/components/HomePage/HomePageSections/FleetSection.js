import React from "react";
import Interior_1 from "../../../assets/Interior_1.jpeg";
import Interior_2 from "../../../assets/Interior_2.jpeg";
import Interior_3 from "../../../assets/Interior_3.jpeg";

const FleetSection = () => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className=" text-center">
          {/* <h1 className="text-4xl font-bold mb-4">Find your perfect fleet</h1>
          <h3 className="text-md text-gray-600 mb-6">
            Choose from our fleet of luxurious vehicles, including sedans, SUVs,
            and vans, equipped with modern amenities to make your journey
            comfortable and enjoyable.
          </h3> */}
          <div className="text-gray-800 flex flex-col justify-center items-center lg:hidden">
            <div className="text-2xl font-semibold mb-2">
              Set Sail with Our
              <span className="text-yellow-500"> Flawless Fleet</span>
            </div>
            <div className="text-lg font-light ">
              Your Ultimate Journey Begins Here!
            </div>
          </div>
          <div className="hidden lg:flex gap-20">
            {/* Text */}
            <div className="w-1/2 flex flex-col justify-center pl-0 sm:pl-4">
              <div className="text-gray-800 flex flex-col justify-center items-center">
                <div className="text-2xl font-semibold mb-2">
                  Set Sail with Our
                  <span className="text-yellow-500"> Flawless Fleet</span>
                </div>
                <div className="text-lg font-light ">
                  Your Ultimate Journey Begins Here!
                </div>
              </div>
            </div>
            {/* Image */}
            <div className="w-1/2 flex justify-center items-center">
              <img
                src="https://imgcdn.oto.com.sg/large/gallery/color/18/199/mg-zs-ev-color-684272.jpg"
                alt="MountainAndCar"
                className="w-auto h-80"
              />
            </div>
          </div>

          <div className="flex flex-col xl:flex-row justify-center items-center gap-4">
            {/* Main Image */}
            <div>
              <img
                src="https://imgd-ct.aeplcdn.com/1056x660/n/a6tv4ua_1563295.jpg?q=80"
                alt="Black ZS EV Car"
                className="w-auto h-80"
              />
            </div>

            {/* Additional Images */}
            <div className="flex flex-col">
              <div>
                <h4 className="text-lg font-bold text-center mb-6">
                  Discover Our Impressive
                  <span className="text-yellow-500"> Interior</span>
                </h4>
              </div>
              <div className="flex flex-col md:flex-row gap-2">
                {/* Image 1 */}
                <img
                  src={Interior_1}
                  alt="Interior 1"
                  className="h-36 rounded-md shadow-md hover:shadow-xl transition duration-300 ease-in-out transform"
                />

                {/* Image 2 */}
                <img
                  src={Interior_2}
                  alt="Interior 2"
                  className="h-36 rounded-md shadow-md hover:shadow-xl transition duration-300 ease-in-out transform"
                />

                {/* Image 3 */}
                <img
                  src={Interior_3}
                  alt="Interior 3"
                  className="h-36 rounded-md shadow-md hover:shadow-xl transition duration-300 ease-in-out transform"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FleetSection;
