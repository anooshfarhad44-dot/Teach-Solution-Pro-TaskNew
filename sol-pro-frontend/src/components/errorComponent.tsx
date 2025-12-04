import React from 'react';
const IllustrationPlaceholder: React.FC = () => (
    <div className="relative w-full max-w-lg h-64 mx-auto bg-transparent flex items-center justify-center">
        <div className="absolute inset-0 bg-green-50/70 rounded-full blur-3xl opacity-50"></div>
        <span className="text-[12rem] md:text-[14rem] font-extrabold text-gray-900 leading-none z-10">
            404
        </span>

        <div className="absolute bottom-0 w-full h-1/4 bg-transparent">
        </div>
    </div>
);


const ErrorComponent: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50 text-gray-800">
            <div className="mb-10">
                <IllustrationPlaceholder />
            </div>

            <h1 className="text-4xl font-semibold mb-4 text-gray-900">
                Ohh! Page Not Found
            </h1>

            <p className="text-lg text-gray-600 max-w-md text-center mb-8">
                We're sorry but we can't seem to find the page you requested. This might be because you have typed the web address incorrectly.
            </p>

            <a
                href="/"
                className="
          flex items-center 
          bg-teal-600 hover:bg-teal-700 
          text-white 
          font-medium 
          py-3 px-6 
          rounded-md 
          shadow-lg 
          transition duration-300
        "
            >
                Back To Home <span className="ml-2 text-xl">↗</span>
            </a>
        </div>
    );
}

export default ErrorComponent;