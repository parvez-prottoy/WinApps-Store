/* eslint-disable no-unused-vars */
import { use, useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import Modal from "../review/Modal";

export default function AppDetail({ app }) {
  const {
    name,
    developer,
    thumbnail,
    gradients,
    downloads,
    category,
    rating,
    description,
    features,
    reviews,
    text_color,
  } = app || {};
  const [isInstall, setIsInstall] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [review, setReview] = useState(null);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const handleInstall = () => {
    setIsInstall(!isInstall);
  };
  console.log(review);
  return (
    <>
      {isModalOpen && (
        <Modal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          setReview={setReview}
        />
      )}
      <div
        style={{
          background: `linear-gradient(to right, ${
            gradients && gradients.start_color
          }, ${gradients && gradients.end_color})`,
        }}
        className={` p-10 rounded-md mt-14 space-y-4`}
      >
        <div className="flex items-center gap-4">
          <img className="w-20 h-20" src={thumbnail} alt={name} />
          <h2 className="text-4xl font-bold">{name}</h2>
        </div>
        <div className={`flex gap-2 text-sm text-${text_color}`}>
          <p className="flex items-center gap-1">
            {rating}
            <FaStar />
            <span>|</span>
            {category}
          </p>
        </div>
        <p>{description}</p>
        {isInstall ? (
          <button
            onClick={handleInstall}
            className="btn bg-info-400 text-primary-500 btn-wide btn-lg border-none"
          >
            UnInstall
          </button>
        ) : (
          <button
            onClick={handleInstall}
            className="btn bg-info-400 text-primary-500 btn-wide btn-lg border-none"
          >
            Install
          </button>
        )}

        <div className={`text-${text_color}`}>
          <p className="text-sm ">Develop by {developer}</p>
          <p className="text-sm ">
            Offers in-app purchases ({downloads} downloads)
          </p>
        </div>
      </div>
      <div className="bg-primary-300 p-10 rounded-md mt-14">
        <h3 className="text-2xl font-bold mb-4">Description</h3>
        <hr className="my-4 text-gray-600" />
        <p>{description}</p>
      </div>
      <div className="bg-primary-300 p-10 rounded-md mt-14">
        <h3 className="text-2xl font-bold mb-4">Ratings and reviews</h3>
        <hr className="my-4 text-gray-600" />
        <div className="flex items-end gap-1">
          <h2 className="text-8xl">{rating} </h2>
          <span className="text-sm text-gray-400">out of 5</span>
        </div>
        <p className="text-sm text-gray-400 mt-4">12/21/2024, {developer}</p>
        <button
          onClick={() => setIsModalOpen(true)}
          disabled={!isInstall}
          className={`btn bg-info-400 text-primary-500 btn-wide btn-lg mt-8 border-none ${
            isInstall || "cursor-not-allowed bg-info-400/50"
          } `}
        >
          Write a review
        </button>
      </div>
      <div className="bg-primary-300 p-10 rounded-md mt-14">
        <h3 className="text-2xl font-bold mb-4">Additional information</h3>
        <hr className="my-4 text-gray-600" />
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2 bg-gray-600/20 p-4">
            <p className="text-sm text-gray-400">Publisher: {developer}</p>
            <p className="text-sm text-gray-400">Installs: {downloads}</p>
            <p className="text-sm text-gray-400">Updated: 12/21/2024</p>
            <p className="text-sm text-gray-400">Current Version: 1.0</p>
          </div>
          <div className="space-y-2 bg-gray-600/20 p-4">
            <h4 className="text-lg font-bold">Features</h4>
            <ul className="list-disc list-inside">
              {features &&
                features.map((feature, index) => (
                  <li key={index} className="text-sm text-gray-400">
                    {feature}
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-primary-300 p-10 rounded-md mt-14">
        <h3 className="text-2xl font-bold mb-4">Review</h3>
        <hr className="my-4 text-gray-600" />
        {!review && <p className="text-sm text-gray-400">No review yet</p>}
        {review && (
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2 bg-gray-600/20 p-4">
              <p className="text-sm text-gray-400">
                Name: {review?.user?.displayName}
              </p>
              <p className="text-sm text-gray-400">Rating: {review?.rating}</p>
              <p className="text-sm text-gray-400">Review: {review?.review}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
