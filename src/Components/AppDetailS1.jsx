import { ToastContainer } from "react-toastify";
import downloadIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";
import reviewIcon from "../assets/icon-review.png";
const AppDetailS1 = ({ app, handleDisable, disabled }) => {
  const { title, companyName, downloads, image, ratingAvg, reviews, size } =
    app || {};

  return (
    <div>
      <div className="flex flex-col items-center sm:flex-row gap-10 mt-10">
        <img className="h-54" src={image} alt={title} />
        <div className="w-full">
          <h3 className="text-3xl font-bold">{title}</h3>
          <p className="text-gray-500">
            Developed by{" "}
            <span className="text-[#632EE3] font-medium">{companyName}</span>
          </p>
          <hr className="text-gray-300" />
          <div className="flex flex-col sm:flex-row sm:gap-10">
            <div className="my-5 space-y-2">
              <img src={downloadIcon} alt="downloadIcon" />
              <p>Downloads</p>
              <h3 className="text-4xl font-bold">{downloads}</h3>
            </div>
            <div className="my-5 space-y-2">
              <img src={ratingIcon} alt="downloadIcon" />
              <p>Avarage Ratings</p>
              <h3 className="text-4xl font-bold">{ratingAvg}</h3>
            </div>
            <div className="my-5 space-y-2">
              <img src={reviewIcon} alt="downloadIcon" />
              <p>Total Reviews</p>
              <h3 className="text-4xl font-bold">{reviews}</h3>
            </div>
          </div>
          <button
            onClick={handleDisable}
            disabled={disabled}
            className="btn bg-[#00D390] text-white border-none"
          >
            {disabled ? "Installed" : `Install Now (${size} MB)`}
          </button>
        </div>
      </div>
      <hr className="text-gray-300 mt-5" />
      <ToastContainer />
    </div>
  );
};

export default AppDetailS1;
