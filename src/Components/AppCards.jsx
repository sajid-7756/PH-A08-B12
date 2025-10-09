import { Download } from "lucide-react";
import star from "../assets/icon-ratings.png";
import { Link } from "react-router";

const AppCards = ({ app }) => {
  const { id, image, title, ratingAvg, downloads } = app;

  return (
    <>
      <Link
        to={`/apps/${id}`}
        className="card bg-base-100 w-full shadow-sm hover:scale-105 transition-all duration-500 my-5 p-5 space-y-5"
      >
        <figure className="p-2 bg-gray-300 rounded-md">
          <img className="h-52" src={image} alt={title} />
        </figure>
        <div>
          <h2 className="card-title">{title}</h2>
          <div className="flex justify-between items-center mt-2">
            <p className="px-1 rounded-md text-[#00D390] bg-[#00D390]/10 flex gap-1 items-center">
              <Download className="h-4" />
              {downloads}
            </p>
            <p className="px-1 rounded-md text-[#FF8811] bg-[#FF8811]/10 text-end flex gap-1 items-center">
              {" "}
              <img className="h-4" src={star} /> {ratingAvg}
            </p>
          </div>
        </div>
      </Link>
    </>
  );
};

export default AppCards;
