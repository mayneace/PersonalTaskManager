import React from "react";
import Task from "../Components/Task";

const MyTask: React.FC = () => {
  return (
    <section className="flex flex-col justify-center mx-auto mt-15 gap-10">
      <div className="flex justify-between w-290 h-16 items-center">
        <h2 className="font-medium text-5xl text-[#292929]">My Tasks</h2>

        <a href="./newTask" className="font-medium text-2xl text-[#974FD0]">
          + Add New Task
        </a>
      </div>

      <Task />

      <a href="#top" className="font-medium text-2xl text-[#974FD0] underline">
        Back To Top
      </a>
    </section>
  );
};

export default MyTask;
