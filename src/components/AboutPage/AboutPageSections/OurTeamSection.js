import React from "react";
const teamMembers = [
  {
    name: "John Doe",
    role: "CEO",
    imgSrc:
      "https://www.svgrepo.com/show/384674/account-avatar-profile-user-11.svg",
  },
  {
    name: "Jane Smith",
    role: "COO",
    imgSrc:
      "https://e7.pngegg.com/pngimages/136/22/png-clipart-user-profile-computer-icons-girl-customer-avatar-angle-heroes-thumbnail.png",
  },
  {
    name: "Michael Johnson",
    role: "CTO",
    imgSrc:
      "https://www.shareicon.net/data/512x512/2016/09/15/829466_man_512x512.png",
  },
  {
    name: "Emily Brown",
    role: "Marketing Manager",
    imgSrc: "https://cdn-icons-png.flaticon.com/512/201/201634.png",
  },
  {
    name: "David Wilson",
    role: "Operations Manager",
    imgSrc:
      "https://e7.pngegg.com/pngimages/304/305/png-clipart-man-with-formal-suit-illustration-web-development-computer-icons-avatar-business-user-profile-child-face.png",
  },
  {
    name: "Jessica Lee",
    role: "Customer Support",
    imgSrc:
      "https://i.pinimg.com/564x/a6/58/32/a65832155622ac173337874f02b218fb.jpg",
  },
  {
    name: "Andrew Taylor",
    role: "Product Manager",
    imgSrc:
      "https://cdn.icon-icons.com/icons2/2643/PNG/512/male_boy_person_people_avatar_icon_159358.png",
  },
  {
    name: "Samantha Clark",
    role: "UX Designer",
    imgSrc: "https://cdn-icons-png.freepik.com/512/147/147142.png",
  },
];
const OurTeamSection = () => {
  return (
    <>
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-700">
              Our team consists of experienced professionals who are passionate
              about providing exceptional service to our customers. Get to know
              the faces behind TEKSI.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center transition duration-300 ease-in-out transform hover:scale-105"
              >
                <img
                  className="w-32 h-32 rounded-full mb-2 shadow-md"
                  src={member.imgSrc}
                  alt={`Team Member ${index + 1}`}
                />
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default OurTeamSection;
