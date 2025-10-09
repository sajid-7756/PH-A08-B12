import { useState } from "react";
import { getInstalled } from "../Utilities/localStorage";
import InstalledList from "../Components/InstalledList";

const Installation = () => {
  const [installed, setinstallation] = useState(() => getInstalled());
  const [sortOrder, setSortOrder] = useState("none");

  const sortetApp = (() => {
    if (sortOrder === "size") {
      return [...installed].sort((a, b) => a.size - b.size);
    } else if (sortOrder === "downloads") {
      return [...installed].sort((a, b) => a.downloads - b.downloads);
    } else {
      return installed;
    }
  })();

  return (
    <>
      <div className="h-full pt-20 py-10 sm:my-0 flex flex-col justify-center items-center space-y-5 px-5 sm:px-0 text-center">
        <div className="space-y-5">
          <h3 className="text-4xl font-black">Your Installed Apps</h3>
          <p className="text-gray-500">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
      </div>
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          <h5>{installed ? installed.length : "0"} Apps Found</h5>
          <select
            onChange={(e) => setSortOrder(e.target.value)}
            defaultValue="Pick a color"
            className="select w-35 md:w-60"
          >
            <option value={"none"}>Sort Apps by</option>
            <option value={"size"}>Size</option>
            <option value={"downloads"}>Downloads</option>
          </select>
        </div>
        <div className="space-y-5 py-5">
          {installed
            ? sortetApp.map((item) => (
                <InstalledList
                  key={item.id}
                  item={item}
                  setinstallation={setinstallation}
                ></InstalledList>
              ))
            : ""}
        </div>
      </div>
    </>
  );
};

export default Installation;
