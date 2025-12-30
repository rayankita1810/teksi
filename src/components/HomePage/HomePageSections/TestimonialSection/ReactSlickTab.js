import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function ReactSlickTab() {
  const testimonials = [
    {
      name: "Mr. Rajesh Gupta",
      text: "TEKSI's service is EXCEPTIONAL! They deliver TOP-NOTCH solutions with PROFESSIONALISM and DEDICATION. HIGHLY RECOMMENDED!",
      profileImage:
        "https://img.freepik.com/premium-vector/men-icon-trendy-avatar-character-cheerful-happy-people-flat-vector-illustration-round-frame-male-portraits-group-team-adorable-guys-isolated-white-background_275421-281.jpg",
      date: "2023-03-15",
    },
    {
      name: "Ms. Priya Sharma",
      text: "TEKSI's QUALITY SERVICE exceeded my expectations! Their EFFICIENCY and SUPPORT are EXEMPLARY. A pleasure to work with!",
      profileImage:
        "https://img.freepik.com/premium-vector/women-trendy-icon-avatar-character-cheerful-happy-people-flat-vector-illustration-round-frame-female-portraits-group-team-adorable-girl-isolated-white-background_275421-279.jpg",
      date: "2023-02-28",
    },
    {
      name: "Mr. Aryan Singh",
      text: "HIGHLY RECOMMEND TEKSI for their PROMPT and EFFICIENT solutions! The team's KNOWLEDGE and SUPPORT are OUTSTANDING!",
      profileImage:
        "https://img.freepik.com/free-vector/isolated-young-handsome-man-different-poses-white-background-illustration_632498-859.jpg?size=338&ext=jpg&ga=GA1.1.1224184972.1711756800&semt=ais",
      date: "2023-01-10",
    },
    {
      name: "Ms. Neha Patel",
      text: "TEKSI impressed me with their DEDICATION to QUALITY and CUSTOMER SATISFACTION. HIGHLY PROFESSIONAL and EFFICIENT!",
      profileImage:
        "https://img.freepik.com/premium-vector/women-trendy-icon-avatar-character-cheerful-happy-people-flat-vector-illustration-round-frame-female-portraits-group-team-adorable-girl-isolated-white-background_275421-279.jpg",
      date: "2022-12-05",
    },
    {
      name: "Mr. Rohan Kumar",
      text: "TEKSI delivers EXACTLY as promised! Their ATTENTION TO DETAIL sets them apart. A RELIABLE and TRUSTWORTHY partner!",
      profileImage:
        "https://img.freepik.com/free-vector/isolated-young-handsome-man-different-poses-white-background-illustration_632498-859.jpg?size=338&ext=jpg&ga=GA1.1.1224184972.1711756800&semt=ais",
      date: "2022-11-20",
    },
    {
      name: "Ms. Pooja Gupta",
      text: "TEKSI's team is HIGHLY PROFESSIONAL, KNOWLEDGEABLE, and RESPONSIVE! Their SERVICE exceeds expectations EVERY TIME!",
      profileImage:
        "https://img.freepik.com/premium-vector/women-trendy-icon-avatar-character-cheerful-happy-people-flat-vector-illustration-round-frame-female-portraits-group-team-adorable-girl-isolated-white-background_275421-279.jpg",
      date: "2022-10-15",
    },
    {
      name: "Mr. Ajay Verma",
      text: "TEKSI provides EXEMPLARY service with INNOVATIVE solutions! Their COMMITMENT to customer satisfaction is ADMIRABLE!",
      profileImage:
        "https://img.freepik.com/free-vector/isolated-young-handsome-man-different-poses-white-background-illustration_632498-859.jpg?size=338&ext=jpg&ga=GA1.1.1224184972.1711756800&semt=ais",
      date: "2022-09-30",
    },
    {
      name: "Ms. Ananya Singh",
      text: "TEKSI's service is EXEMPLARY! Their SUPPORT and EFFICIENCY are unmatched. A PLEASURE to work with!",
      profileImage:
        "https://img.freepik.com/premium-vector/women-trendy-icon-avatar-character-cheerful-happy-people-flat-vector-illustration-round-frame-female-portraits-group-team-adorable-girl-isolated-white-background_275421-279.jpg",
      date: "2022-08-25",
    },
    {
      name: "Mr. Aditya Sharma",
      text: "TEKSI goes ABOVE and BEYOND to ensure CUSTOMER SATISFACTION! Their DEDICATION and PROFESSIONALISM are commendable!",
      profileImage:
        "https://img.freepik.com/premium-vector/women-trendy-icon-avatar-character-cheerful-happy-people-flat-vector-illustration-round-frame-female-portraits-group-team-adorable-girl-isolated-white-background_275421-279.jpg",
      date: "2022-07-10",
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear"
    
  };
  return (
    <>
      <Slider {...settings} className="">
        
        {testimonials.map((testimonial, index) => (
          <div
          key={index}
        >
            <div className="flex flex-col items-center p-8 rounded-lg shadow-lg mx-2 h-80">
              <div className="text-md mb-4">
                <span className="text-xl font-bold">&ldquo; </span>
                {testimonial.text}
                <span className="text-xl font-bold"> &rdquo;</span>
              </div>
              <div className="mb-2 text-sm text-center">
                - {testimonial.name}, {testimonial.date}
              </div>
              <div className="flex justify-center">
                <img
                  className="w-1/4"
                  src={testimonial.profileImage}
                  alt={testimonial.name}
                />
              </div>
            </div>
          </div>
        ))}
        
      </Slider>
    </>
  );
}

export default ReactSlickTab;
