import { useState } from "react";
import AppCards from "../Components/AppCards";
import useApps from "../Hooks/useApps";
import NoFoundMsg from "../Components/NoFoundMsg";
import LoadingSpinner from "../Components/LoadingSpinner";

const Apps = () => {
  const [search, setSearch] = useState("");
  const { apps, loading } = useApps();
  const [searchLoading, setSearchLoading] = useState(false);

  if (loading) return <LoadingSpinner></LoadingSpinner>;

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setSearchLoading(true);

    clearTimeout(window.searchTimer);
    window.searchTimer = setTimeout(() => {
      setSearchLoading(false);
    }, 300);
  };

  const term = search.trim().toLowerCase();

  const searchProduct = term
    ? apps.filter((app) => app.title.toLowerCase().includes(term))
    : apps;

  return (
    <>
      <div className="my-15 space-y-5 flex flex-col justify-center items-center container mx-auto px-5 sm:px-0 text-center">
        <div className="flex flex-col items-center space-y-5 w-full">
          <h3 className="text-4xl font-bold">Our All Applications</h3>
          <p className="text-gray-500">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
          <div className="container flex items-center justify-between">
            <p className="font-semibold">({searchProduct.length}) Apps Found</p>
            <label className="input">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input
                defaultValue={search}
                onChange={(e) => handleSearch(e)}
                type="search"
                placeholder="Search Apps"
              />
            </label>
          </div>

          {searchLoading ? (
            <LoadingSpinner></LoadingSpinner>
          ) : searchProduct.length === 0 ? (
            <NoFoundMsg></NoFoundMsg>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-110 sm:w-full p-20 sm:p-0">
              {searchProduct.map((app) => (
                <AppCards key={app.id} app={app}></AppCards>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Apps;

// {searchProduct.length === 0 ? (
//       <NoFoundMsg></NoFoundMsg>
//     ) : (
//       searchProduct.map((app) => (
//         <AppCards key={app.id} app={app}></AppCards>
//       ))
//     )}
