import React from "react";
import tasking from "../assets/Property 1=Frame 1.png";
import { Link } from "react-router-dom";

const Cover: React.FC = () => {
  return (
    <section className="flex h-100 bg-white mx-auto mt-25">
      <div className="flex items-center w-300 justify-between">
        <div className="flex flex-col w-134 h-93 items-start gap-10  text-left">
          <h1 className="font-medium w-150 text-6xl text-[#292929]">
            Manage your Tasks on{" "}
            <span className="text-[#974FD0]">TaskDuty</span>
          </h1>

          <p className="font-normal text-2xl text-[#737121]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non tellus,
            sapien, morbi ante nunc euismod ac felis ac. Massa et, at platea
            tempus duis non eget. Hendrerit tortor fermentum bibendum mi nisl
            semper porttitor. Nec accumsan.
          </p>

          <Link to="./myTask">
            <button className="flex items-center justify-center py-2.5 px-6.25  rounded-lg bg-[#974fd0] text-white cursor-pointer">
              Go to My Tasks
            </button>
          </Link>
        </div>

        <img src={tasking} alt="" className="w-120" />
      </div>
    </section>
  );
};

export default Cover;
