// import
import HeroPage from "./Pages/HeroPage";
import Navbar from "./component/Navbar";
import Mpvancancis from "./Pages/HomePage/Mp-vancancis";
import Workflow from "./Pages/HomePage/Workflow";
import Footercontainer from "./Pages/HomePage/footer";

function App() {
  return (
    <div className="min-h-screen bg-[#f2f2f2] dark:bg-gray-950 transition-colors duration-300">
      <Navbar />
      {/* Hero Page */}
      <HeroPage />
      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:justify-between gap-4 lg:gap-0 w-full px-4 lg:w-[75%] lg:px-0 mx-auto my-8">
        {/* Card 1 */}
        <div className="bg-white dark:bg-gray-900 border border-transparent dark:border-gray-800 p-3 flex items-center justify-center rounded-xl space-x-2 w-full lg:w-[200px] transition-colors shadow-sm dark:shadow-none">
          <img
            src="https://media.licdn.com/dms/image/sync/v2/D4D27AQHzLPIaYyPmvw/articleshare-shrink_1280_800/B4DZq1U2o1HwAQ-/0/1763978734455?e=2147483647&v=beta&t=GQrin7dlBM79nn0gKLLVCiWvPovb0j5cuGhCOpg1rtM"
            alt="logo"
            className="w-10 h-10"
          />
          <div>
            <span className="font-bold text-gray-900 dark:text-white">
              1,75,234
            </span>
            <p className="text-sm text-gray-500 dark:text-gray-400">Live Job</p>
          </div>
        </div>
        {/* Card 2 */}
        <div className="bg-white dark:bg-gray-900 border border-transparent dark:border-gray-800 p-3 flex items-center justify-center rounded-xl space-x-2 w-full lg:w-[200px] transition-colors shadow-sm dark:shadow-none">
          <img
            src="https://career.meiko.com/fileadmin/_processed_/8/8/csm_icon_countries_a641deffc9.gif"
            alt="logo"
            className="w-10 h-10"
          />
          <div>
            <span className="font-bold text-gray-900 dark:text-white">
              97,354
            </span>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Companies
            </p>
          </div>
        </div>
        {/* Card 3 */}
        <div className="bg-white dark:bg-gray-900 border border-transparent dark:border-gray-800 p-3 flex items-center justify-center rounded-xl space-x-2 w-full lg:w-[200px] transition-colors shadow-sm dark:shadow-none">
          <img
            src="https://career.meiko.com/fileadmin/_processed_/b/8/csm_icon_employee_a60952889f.gif"
            alt="logo"
            className="w-10 h-10"
          />
          <div>
            <span className="font-bold text-gray-900 dark:text-white">
              38,47,154
            </span>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Candidates
            </p>
          </div>
        </div>
        {/* Card 4 */}
        <div className="bg-white dark:bg-gray-900 border border-transparent dark:border-gray-800 p-3 flex items-center justify-center rounded-xl space-x-2 w-full lg:w-[200px] transition-colors shadow-sm dark:shadow-none">
          <img
            src="https://media.licdn.com/dms/image/sync/v2/D4D27AQHzLPIaYyPmvw/articleshare-shrink_1280_800/B4DZq1U2o1HwAQ-/0/1763978734455?e=2147483647&v=beta&t=GQrin7dlBM79nn0gKLLVCiWvPovb0j5cuGhCOpg1rtM"
            alt="logo"
            className="w-10 h-10"
          />
          <div>
            <span className="font-bold text-gray-900 dark:text-white">
              7,589
            </span>
            <p className="text-sm text-gray-500 dark:text-gray-400">New Job</p>
          </div>
        </div>
      </div>
      {/*import Components */}
      <Mpvancancis />
      <Workflow />
      <Footercontainer />
    </div>
  );
}

export default App;
