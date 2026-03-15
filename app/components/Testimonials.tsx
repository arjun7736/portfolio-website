"use client";

import React from "react";

const Testimonials = () => {
  return (
    <div className="py-20" id="testimonials">
      <h1 className="heading text-center text-4xl lg:text-5xl font-bold">
        Kind words from{" "}
        <span className="text-purple">satisfied clients</span>
      </h1>
      <div className="flex flex-col items-center justify-center p-4 gap-8 mt-10">
        <div className="h-[50vh] md:h-120 rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden">
          {/* Scrolling testimonials placeholder */}
          <div className="flex flex-col gap-5 max-w-[80vw] md:max-w-[40vw] p-10 glassmorphism rounded-2xl relative">
            <p className="text-lg leading-[1.6] text-white font-normal italic">
              "Collaborating with John was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. John's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, John is the ideal partner."
            </p>
            <div className="flex flex-row items-center mt-5">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100"
                alt="profile"
                className="w-10 h-10 rounded-full"
              />
              <div className="flex flex-col ms-3">
                <span className="text-xl leading-[1.6] text-white font-bold">
                  Michael Johnson
                </span>
                <span className="text-sm leading-[1.6] text-white-100 font-normal">
                  Director of AlphaStream Technologies
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-16 mt-10">
          {companies.map(({ id, img, name, nameImg }) => (
            <div key={id} className="flex md:max-w-60 max-w-32 gap-2">
              <img
                src={img}
                alt={name}
                className="md:w-10 w-5"
              />
              <img
                src={nameImg}
                alt={name}
                className="md:w-24 w-20"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;

const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "https://v5.airtable.com/v0/40960/60960/Cloudinary_Logo.png",
    nameImg: "https://v5.airtable.com/v0/40960/60960/Cloudinary_Logo.png",
  },
  {
    id: 2,
    name: "appwrite",
    img: "https://appwrite.io/images/logos/appwrite.svg",
    nameImg: "https://appwrite.io/images/logos/appwrite.svg",
  },
  {
    id: 3,
    name: "hostinger",
    img: "https://www.hostinger.com/assets/images/logo-hostinger.svg",
    nameImg: "https://www.hostinger.com/assets/images/logo-hostinger.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "https://getstream.io/static/6b8d4fae/stream-logo.svg",
    nameImg: "https://getstream.io/static/6b8d4fae/stream-logo.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "https://www.docker.com/wp-content/uploads/2022/03/vertical-logo-monochromatic.png",
    nameImg: "https://www.docker.com/wp-content/uploads/2022/03/vertical-logo-monochromatic.png",
  },
];
