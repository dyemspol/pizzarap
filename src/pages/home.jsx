import React from "react";
import Header from "../components/header";
import HeroPicture from "../assets/img/pizzaHeroSection.png";
const home = () => {
  return (
    <div>
      <Header className=""></Header>
      <main
        style={{ backgroundImage: `url(${HeroPicture})` }}
        className="bg-cover bg-center bg-no-repeat  h-[80vh] relative"
      >
        {/* overlay */}
        <div className="absolute inset-0 bg-black/31  ">
          <div className=" mx-4 sm:mx-16 h-full flex items-center justify-center sm:justify-start">
            <div className="">
              <h2 className="text-white text-4xl sm:text-5xl text-center sm:text-left">
                Crafting Exceptional
              </h2>
              <h2 className="text-white text-4xl sm:text-5xl text-center sm:text-left">
                Pizza, One Slice at a Time.
              </h2>
              <p className="text-white text-base text-center sm:text-left sm:text-lg">
                Made fresh. Baked to perfection. Loved by everyone.
              </p>
              <div className="flex justify-center sm:justify-start mt-2">
                <button
                  style={{ backgroundColor: "#E2A234" }}
                  className="text-white rounded-lg py-1 px-6 cursor-pointer "
                >
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* topPicks */}
      <div className="py-10">
        <h2 className="text-center text-2xl sm:text-3xl">Top Picks</h2>
      </div>
    </div>
  );
};

export default home;
