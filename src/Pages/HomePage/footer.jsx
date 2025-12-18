function Footercontainer() {
  return (
    <div className="bg-black px-4 lg:px-[10%] text-white py-10">
      <div className="grid grid-cols-2 lg:flex lg:justify-between gap-8 lg:gap-0">
        <div className="col-span-2 lg:col-auto">
          <h1 className="text-lg font-bold mb-2">Jobpilot</h1>
          <span className="text-gray-300 block mb-2">
            Call now : <span className="text-white">(234) 567-7898</span>
          </span>
          <p className="text-gray-500 text-sm">
            9098 Elgin st. celina, delaware 10083 ,new{" "}
            <br className="hidden lg:block" />
            youk, United states of America
          </p>
        </div>
        {/* Quick Links */}
        <div>
          <h1 className="text-lg font-bold mb-4">Quick Link</h1>
          <ul>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              About
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Contact
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Pricing
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Blog
            </li>
          </ul>
        </div>
        {/* Candidate */}
        <div>
          <h1 className="text-lg font-bold mb-4">Candidate</h1>
          <ul>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Browse Jobs
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Browse Employers
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Candidate Dashboard
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Saved Jobs
            </li>
          </ul>
        </div>
        {/* Employers */}
        <div>
          <h1 className="text-lg font-bold mb-4">Employers</h1>
          <ul>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Post a Job
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Browse Candidates
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Employers Dashboard
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Applications
            </li>
          </ul>
        </div>
        {/* Support */}
        <div>
          <h1 className="text-lg font-bold mb-4">Support</h1>
          <ul>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Faqs
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Privacy Policy
            </li>
            <li className="text-gray-500 hover:text-white cursor-pointer mb-1">
              Terms & Conditions
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Footercontainer;
