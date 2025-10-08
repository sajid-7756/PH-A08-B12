import AppCards from "../Components/AppCards";
import useApps from "../Hooks/useApps";

const Apps = () => {
  const { apps } = useApps();
  console.log(apps);
  return (
    <>
      <div className="my-15 space-y-5 flex flex-col justify-center items-center container mx-auto">
        <div className="flex flex-col items-center justify-center space-y-5">
          <h3 className="text-4xl font-bold">Our All Applications</h3>
          <p className="text-gray-500">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
          <div className="container flex items-center justify-between">
            <p className="font-semibold">({apps.length}) Apps Found</p>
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
              <input type="search" required placeholder="Search Apps" />
            </label>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {apps.map((app) => (
              <AppCards key={app.id} app={app}></AppCards>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Apps;
