import { FaQuoteRight } from "react-icons/fa";

export default function Testimonial({ name, text }) {
  return (
    <div className=" bg-[#3B9DF8] text-white shadow-2xl rounded-lg p-6 relative">
      <FaQuoteRight className="text-[4rem] text-[#e9e9e959] absolute top-[10%] right-[10%] " />
      <div className="flex items-center gap-4 mt-4">
        <div>
          <h2 className="text-[1rem] font-[500]">{name}</h2>
          <p className="text-[0.9rem] text-[#e9e9e9]">CEO of Miracle</p>
        </div>
      </div>

      <p className="text-justify text-[0.9rem] my-3 text-[#e9e9e9]">{text}</p>
    </div>
  );
}
