import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router";

export default function AppCard({ app }) {
  const { id, name, category, rating, downloads, thumbnail } = app;
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/apps/${name}`)}
      key={id}
      className="flex gap-6 p-4 items-center bg-gray-600/20 shadow-2xl rounded-xl cursor-pointer hover:bg-gray-600/40"
    >
      <img className="w-20 h-20" src={thumbnail} alt="" />
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">{name}</h3>
        <div className="flex gap-2 text-sm text-gray-400">
          <p className="flex items-center gap-1">
            {rating}
            <FaStar />
            <span>|</span>
            {category}
          </p>
        </div>
        <p className="text-sm text-gray-300">Downloads {downloads}</p>
      </div>
    </div>
  );
}
