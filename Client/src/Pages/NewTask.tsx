import React from "react";
import { IoIosArrowBack } from "react-icons/io";
import { Link } from "react-router-dom";

const NewTask: React.FC = () => {
  return (
    <div className="flex my-10">
      <div className="flex flex-col w-290 mx-auto gap-7">
        <div className="flex items-center gap-3">
          <Link to="/myTask">
            <IoIosArrowBack className="text-5xl" />{" "}
          </Link>

          <p className="font-medium text-[50px] text-[#292929]">New Task</p>
        </div>

        <form action="" className="max-w-md py-6 bg-white flex flex-col gap-10">
          {/*  Task Title Field  */}
          <div className="relative">
            <label className="absolute -top-6 left-9 bg-white px-1 text-[30px] font-normal text-gray-400">
              Task Title
            </label>
            <input
              type="text"
              placeholder="E.g Project Defense, Assignment ..."
              className="w-270 h-21 border border-gray-200 rounded-lg px-10 py-4 text-gray-700 placeholder-gray-300 placeholder:text-[18px] focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>

          {/*  Description Field  */}
          <div className="relative">
            <label className="absolute -top-6 left-9 bg-white px-1 text-[30px] font-normal text-gray-400">
              Description
            </label>
            <textarea
              rows={8}
              placeholder="Briefly describe your task..."
              className="w-270 border border-gray-200 rounded-lg px-10 py-7 text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-1 focus:ring-purple-500 resize-none placeholder:text-[18px]"
            ></textarea>
          </div>

          {/*  Tags Field  */}
          <div className="relative">
            <label className="absolute -top-6 left-8 bg-white px-1 text-[30px] font-normal text-gray-400">
              Tags
            </label>
            <div className="w-270 border border-gray-200 rounded-lg px-9 py-7 flex items-center justify-between">
              <div className="flex space-x-2">
                <span className="bg-[#9C9C9C] text-white font-normal text-[18px] px-6 py-2 rounded">
                  Urgent
                </span>
                <span className="bg-[#9C9C9C] text-white font-normal text-[18px] px-6 py-2 rounded">
                  Important
                </span>
              </div>
              {/*  Chevron Down Icon  */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>

          {/* <!-- Done Button --> */}
          <button className="w-270 h-21 bg-[#9333ea] hover:bg-[#7e22ce] text-white font-medium text-[30px] py-4 rounded-lg transition-colors cursor-pointer">
            Done
          </button>
        </form>

        <a
          href="#top"
          className="font-medium text-2xl text-[#974FD0] underline"
        >
          Back To Top
        </a>
      </div>
    </div>
  );
};

export default NewTask;
