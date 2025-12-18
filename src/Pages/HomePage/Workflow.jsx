import {
  UserPlus,
  CloudUpload,
  Search,
  BadgeCheck,
  MoveRight,
} from "lucide-react";

function Workflow() {
  return (
    <div className="px-4 lg:px-[10%]">
      <h1 className="text-3xl pb-8 font-bold flex justify-center text-center">
        How jobpilot work
      </h1>
      <div className="flex flex-col lg:flex-row justify-between gap-y-10 lg:gap-y-0 gap-x-5 pb-10 items-center">
        {/* Create Account */}
        <div className="flex flex-col items-center py-10 w-full lg:w-1/4 text-center">
          <div className="bg-white w-20 h-20 rounded-full flex justify-center items-center mb-5">
            <UserPlus color="#2073d0" size={40} />
          </div>
          <span className="font-medium">Create account</span>
          <p className="text-sm text-gray-500">
            Aliquam facilisis egestas sapien, nec tempor leo tristique at
          </p>
        </div>
        <div className="hidden lg:block">
          <MoveRight color="#2073d0" size={30} />
        </div>

        {/* Profile detail */}
        <div className="flex flex-col items-center bg-white px-5 py-10 w-full lg:w-1/4 rounded-2xl text-center shadow-md lg:shadow-none">
          <div className="bg-[#4489d8] w-20 h-20 rounded-full flex justify-center items-center mb-5">
            <CloudUpload color="white" />
          </div>
          <span className="font-medium text-black">Upload Resume/details</span>
          <p className="text-sm text-gray-500">
            Curabitur sit amet maximus ligula. Nam a nulla ante. Nam sodales
          </p>
        </div>
        <div className="hidden lg:block">
          <MoveRight color="#2073d0" size={30} />
        </div>

        {/* Find job */}
        <div className="flex flex-col items-center py-10 w-full lg:w-1/4 text-center">
          <div className="bg-white w-20 h-20 rounded-full flex justify-center items-center mb-5">
            <Search color="#2073d0" size={40} />
          </div>
          <span className="font-medium">Find Suitable job</span>
          <p className="text-sm text-gray-500">
            Phasellus quis eleifend ex. Morbi nec fringilla nibh.
          </p>
        </div>
        <div className="hidden lg:block">
          <MoveRight color="#2073d0" size={30} />
        </div>

        {/* Apply job */}
        <div className="flex flex-col items-center py-10 w-full lg:w-1/4 text-center">
          <div className="bg-white w-20 h-20 rounded-full flex justify-center items-center mb-5">
            <BadgeCheck color="#2073d0" />
          </div>
          <span className="font-medium">Apply job</span>
          <p className="text-sm text-gray-500">
            Curabitur sit amet maximus ligula. Nam a nulla ante, Nam sodales
            purus.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Workflow;
