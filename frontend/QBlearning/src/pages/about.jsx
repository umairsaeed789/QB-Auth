import React from "react";
// import aboutImage from "../assets/myImage.jpg"; // adjust the path as needed

function about() {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center min-h-screen bg-gradient-to-r from-gray-100 to-gray-200 p-6">
      {/* LEFT CONTENT */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-2xl text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            About Our Platform
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed text-lg">
            Welcome to our platform — crafted to simplify your workflow and
            enhance productivity. We’re dedicated to providing a seamless,
            secure, and elegant web experience that helps you manage data
            effortlessly.
          </p>

          <p className="text-gray-600 mb-8 leading-relaxed text-lg">
            Our mission is to merge innovation with simplicity — creating tools
            that are both powerful and intuitive. Whether you're learning,
            collaborating, or managing projects, we empower you to achieve more
            with ease and clarity.
          </p>

          <button
            onClick={() => window.history.back()}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-8 rounded-lg font-medium hover:opacity-90 transition duration-300 shadow-md"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default about;
