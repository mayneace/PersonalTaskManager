import React from "react";
import { LiaEdit } from "react-icons/lia";
import { RiDeleteBinLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const Task: React.FC = () => {
  return (
    <div className="flex flex-col w-290 h-79 border border-gray-300 rounded-xl mt-15 mx-auto">
      <div className="flex justify-between items-center h-20 px-5">
        <p className="text-[#F38383] font-normal text-2xl ">Urgent</p>

        <div className="flex gap-5">
          <Link to="/editTask">
            <button className="flex items-center py-2.5 px-6.25  rounded-lg bg-[#974fd0] text-white gap-2 cursor-pointer">
              {" "}
              <LiaEdit /> Edit
            </button>
          </Link>

          <button className="flex items-center py-2.5 px-6.25  rounded-lg text-[#974fd0] border border-[#974fd0] gap-2 cursor-pointer">
            {" "}
            <RiDeleteBinLine /> Delete
          </button>
        </div>
      </div>

      <hr className="border-x border-gray-300 w-280 mx-auto" />

      <div className="text-left px-5 py-5 flex flex-col gap-5">
        <h2 className="font-normal text-[35px] text-[#292929]">
          FinTech Website Update
        </h2>

        <p className="font-normal text-[24px] text-[#737171]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet quis
          nibh posuere non tempor. Erat mattis gravida pulvinar nibh aliquam
          faucibus et magna. Interdum eu tempus ultricies cras neque mi. Eget
          tellus suspendisse et viverra.
        </p>
      </div>
    </div>
  );
};

export default Task;
