import { RxCross1 } from "react-icons/rx";
import { FaStar } from "react-icons/fa";
import { use, useState } from "react";
import AuthContext from "../../context/AuthContext";

export default function Modal({ isModalOpen, setIsModalOpen, setReview }) {
  const [rating, setRating] = useState(0);
  const { user } = use(AuthContext);
  const [hover, setHover] = useState(null);
  const handleSubmit = (e) => {
    const review = e.target.review.value;
    setReview({
      rating,
      review,
      user,
    });
    setIsModalOpen(false);
  };
  return (
    <div
      className={`${
        isModalOpen ? " scale-[1] opacity-100" : " scale-[0] opacity-0"
      } w-full h-screen fixed top-0 left-0 z-[200000000] bg-[#0000002a] flex items-center justify-center transition-all duration-300`}
    >
      <div className={`w-[90%] md:w-[30%] rounded-lg p-4 bg-primary-300`}>
        <RxCross1
          className="p-2 text-[2.5rem] hover:bg-[#e7e7e7] rounded-full transition-all duration-300 cursor-pointer"
          onClick={() => setIsModalOpen(false)}
        />
        <form
          onSubmit={handleSubmit}
          className="text-white boxShadow rounded-md border border-gray-200 w-full p-4 sm:p-8"
        >
          <h3 className="text-[24px] font-semibold  text-center">
            Rate Your Experience
          </h3>
          <p className="text-[14px] font-[400] text-gray-500 text-center">
            Please rate your experience below
          </p>

          <div className="flex items-center sm:flex-row flex-col sm:space-x-12 w-full my-[20px] justify-center">
            <div className="flex items-center space-x-6 justify-center mb-[10px]">
              {[...Array(5)].map((_, index) => {
                const starRating = index + 1;
                return (
                  <FaStar
                    key={starRating}
                    className={`cursor-pointer ${
                      starRating <= (hover || rating)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                    size={26}
                    onClick={() => setRating(starRating)}
                    onMouseEnter={() => setHover(starRating)}
                    onMouseLeave={() => setHover(null)}
                  />
                );
              })}
            </div>
            <span className="text-gray-500">4/5 stars</span>
          </div>

          <label className="text-gray-500">Additional Review</label>
          <textarea
            name="review"
            placeholder="My review is!!"
            className="w-full border-gray-400 resize-none outline-none focus:border-primary border rounded-md p-2 min-h-[100px]"
          ></textarea>

          <button
            type="submit"
            className={`py-2 px-4 border border-r-blue-400 rounded-md w-full mt-[10px]`}
          >
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
}
