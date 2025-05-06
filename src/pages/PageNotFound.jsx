import { useNavigate } from "react-router";

export default function PageNotFound() {
  const navigate = useNavigate();
  return (
    <div className="boxShadow px-10 w-full lg:flex-row gap-[30px] lg:gap-0 flex-col flex items-center justify-evenly py-20 rounded-xl max-h-screen">
      <div className="w-[80%] lg:w-[40%]">
        <img
          src="https://i.ibb.co/HdHH4Pb/Frame-6.png"
          alt="illustration"
          className="w-full"
        />
      </div>

      <div className="w-full lg:w-[30%] text-center lg:text-start">
        <h1 className="text-[2.5rem] sm:text-[4rem] font-[800]  leading-[80px]">
          OOPS!
        </h1>

        <h3 className="text-[#566FA7] text-[0.9rem] sm:text-[1.2rem]">
          Looks like big foot has broken the link
        </h3>

        <button
          onClick={() => navigate(-1)}
          className="py-3 px-6 sm:px-8 text-[0.9rem] sm:text-[1rem] rounded-full bg-info-400 text-primary-500 mt-8 cursor-pointer"
        >
          Back to homepage
        </button>
      </div>
    </div>
  );
}
