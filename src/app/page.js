import React from "react";
import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";
import Social from "./social/page";
import Photo from "./photo/page";

const Home = () => {
  return (
    <section>
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          <div className="text-center xl:text-left">
            <span>Software Developer</span>
            <h1 className="h1 mb-6">
              Hello I'm <br />
              <span className="text-accent">Andrew Antwi</span>
            </h1>
            <p className="max-w-[500px] mb-9 text-white/80">
              I am a software developer specializing in building (and
              occasionally designing) exceptional digital experiences.
              Currently, I am focused on building responsive full-stack web
              applications.
            </p>
            {/* <div className="flex items-center justify-center xl:justify-start gap-4">
              <button className="btn btn-lg btn-primary">Contact Me</button>
              <button className="btn btn-lg btn-outline">See My Work</button>
            </div> */}
          </div>
          <div className="flex flex-col items-center xl:flex-row gap-8">
            <Button
              variant="outline"
              size="lg"
              className="uppercase flex items-center gap-2"
            >
              <span>Download CV</span>
              <FiDownload className="text-xl" />
            </Button>
            <div className="mb-8 xl:mb-0">
              <Social
                containerStyles="flex gap-6"
                iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500"
              />
            </div>
          </div>
          <div><Photo /></div>
        </div>
      </div>
    </section>
  );
};

export default Home;
