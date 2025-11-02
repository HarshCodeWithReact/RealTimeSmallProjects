import React from "react";

const CreateTask = () => {
  return (
    <div className="mt-10 max-w-9xl  mx-auto bg-gray-900 p-8 rounded-xl shadow-lg ">
      <form className="grid grid-cols-2 gap-15">
        {/* Left side */}
        <div className="flex flex-col space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Task Title
            </label>
            <input
              className="w-full bg-transparent border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              type="text"
              placeholder="Make a UI design"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Date</label>
            <input
              type="date"
              className="w-full bg-transparent border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Assign to
            </label>
            <input
              type="text"
              className="w-full bg-transparent border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="employee name"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Category</label>
            <input
              type="text"
              className="w-full bg-transparent border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="design, dev, etc"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex flex-col space-y-4 ">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Description
            </label>
            <textarea
              rows="6"
              className="w-full bg-transparent border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter task details..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-md font-medium transition"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
