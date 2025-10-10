import { useEffect, useState } from "react";
import { getInstalled } from "../Utilities/localStorage";
import InstalledList from "../Components/InstalledList";
import LoadingSpinner from "../Components/LoadingSpinner";

const Installation = () => {
  const [installed, setinstallation] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  const [loading, setLoading] = useState(true);

  const sortetApp = (() => {
    if (sortOrder === "price-asc") {
      return [...installed].sort((a, b) => a.size - b.size);
    } else if (sortOrder === "price-desc") {
      return [...installed].sort((a, b) => b.size - a.size);
    } else {
      return installed;
    }
  })();

  useEffect(() => {
    const timer = setTimeout(() => {
      const apps = getInstalled();
      setinstallation(apps);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <LoadingSpinner></LoadingSpinner>
      ) : (
        <>
          <div className="pt-20 py-10 flex flex-col justify-center items-center space-y-5 px-5 sm:px-0 text-center">
            <title>Hero - Installed Apps</title>
            <div className="space-y-5">
              <h3 className="text-4xl font-black">Your Installed Apps</h3>
              <p className="text-gray-500">
                Explore All Trending Apps on the Market developed by us
              </p>
            </div>
          </div>

          <div className="container mx-auto px-5 sm:px-0 pb-20">
            <div className="flex justify-between items-center">
              <h5 className="text-2xl font-semibold">
                {installed ? installed.length : "0"} Apps Found
              </h5>
              <select
                onChange={(e) => setSortOrder(e.target.value)}
                className="select w-35 md:w-60"
              >
                <option disabled={true} value={"none"}>
                  Sort by price
                </option>
                <option value={"price-asc"}>low &gt; high</option>
                <option value={"price-desc"}>high &gt; low</option>
              </select>
            </div>

            <div className="space-y-5 py-5">
              {installed &&
                sortetApp.map((item) => (
                  <InstalledList
                    key={item.id}
                    item={item}
                    setinstallation={setinstallation}
                  />
                ))}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Installation;
