import React from "react";

function Mpvancancis() {
  return (
    <div className="px-4 lg:px-[10%] bg-white dark:bg-gray-900 mt-10 lg:mt-25 mb-10 pb-5 transition-colors duration-300">
      <h1 className="font-medium text-xl lg:text-2xl pt-10 text-center lg:text-left text-gray-900 dark:text-white">
        Most Popular Vacancies
      </h1>
      {/* Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:justify-between mt-8 lg:mt-6 gap-8 lg:gap-0 text-center lg:text-left">
        {/* Column 1 */}
        <div className="space-y-4 lg:space-y-0">
          <div className="mb-4 lg:mb-0">
            <h1 className="font-medium text-md text-gray-900 dark:text-gray-200">
              Anesthesiologists
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              45,904 Open Positions
            </p>
          </div>
          <div className="mb-4 lg:mb-0">
            <h1 className="font-medium text-md mt-0 lg:mt-2.5 text-gray-900 dark:text-gray-200">
              Maxilloufacioal Surgeons
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              74,875 Open Positions
            </p>
          </div>
          <div>
            <h1 className="font-medium text-md mt-0 lg:mt-2.5 text-gray-900 dark:text-gray-200">
              Financial Manager
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              61,875 Open Positions
            </p>
          </div>
        </div>
        {/* Column 2 */}
        <div className="space-y-4 lg:space-y-0">
          <div className="mb-4 lg:mb-0">
            <h1 className="font-medium text-md text-gray-900 dark:text-gray-200">
              Surgeons
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              50,364 Open Positions
            </p>
          </div>
          <div className="mb-4 lg:mb-0">
            <h1 className="font-medium text-md mt-0 lg:mt-2.5 text-gray-900 dark:text-gray-200">
              Software Developer
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              43359 Open Positions
            </p>
          </div>
          <div>
            <h1 className="font-medium text-md mt-0 lg:mt-2.5 text-gray-900 dark:text-gray-200">
              Management Analysis
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              93.046 Open Positions
            </p>
          </div>
        </div>
        {/* Column 3 */}
        <div className="space-y-4 lg:space-y-0">
          <div className="mb-4 lg:mb-0">
            <h1 className="font-medium text-md text-gray-900 dark:text-gray-200">
              Obstetricians-Gynecologists
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              4,339 Open Positions
            </p>
          </div>
          <div className="mb-4 lg:mb-0">
            <h1 className="font-medium text-md mt-0 lg:mt-2.5 text-gray-900 dark:text-gray-200">
              Psychiatrists
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              18,599 Open Positions
            </p>
          </div>
          <div>
            <h1 className="font-medium text-md mt-0 lg:mt-2.5 text-gray-900 dark:text-gray-200">
              IT Manager
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              50,963 Open Positions
            </p>
          </div>
        </div>
        {/* Column 4 */}
        <div className="space-y-4 lg:space-y-0">
          <div className="mb-4 lg:mb-0">
            <h1 className="font-medium text-md text-gray-900 dark:text-gray-200">
              Orthodontists
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              20,079 Open Positions
            </p>
          </div>
          <div className="mb-4 lg:mb-0">
            <h1 className="font-medium text-md mt-0 lg:mt-2.5 text-gray-900 dark:text-gray-200">
              Data Scientist
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              28,200 Open Positions
            </p>
          </div>
          <div>
            <h1 className="font-medium text-md mt-0 lg:mt-2.5 text-gray-900 dark:text-gray-200">
              Operations Research Analysis
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              16,627 Open Positions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mpvancancis;
