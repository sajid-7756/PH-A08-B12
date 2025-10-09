import downloadIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";
import { removeInstalled } from "../Utilities/localStorage";

const InstalledList = ({ item, setinstallation }) => {
  const { image, downloads, ratingAvg, size, title } = item;

  const handleUninstall = () => {
    removeInstalled(item);
    setinstallation((prev) => prev.filter((p) => p.id !== item.id));
  };

  return (
    <div className="bg-white rounded-md flex justify-between items-center px-5 py-3 shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-3">
        <img
          className="h-14 w-14 rounded-md object-cover"
          src={image}
          alt={title}
        />
        <div>
          <h4 className="text-lg font-semibold">{title}</h4>
          <div className="flex gap-4 text-sm mt-1">
            <p className="flex items-center gap-1 text-[#00D390]">
              <img className="h-4" src={downloadIcon} alt="Downloads" />
              {downloads}
            </p>
            <p className="flex items-center gap-1 text-[#FF8811]">
              <img className="h-4" src={ratingIcon} alt="Rating" />
              {ratingAvg}
            </p>
            <p className="text-gray-500">{size} MB</p>
          </div>
        </div>
      </div>

      <button
        onClick={handleUninstall}
        className="btn border-none bg-[#FF3B30] hover:bg-[#e3322b] text-white"
      >
        Uninstall
      </button>
    </div>
  );
};

export default InstalledList;
