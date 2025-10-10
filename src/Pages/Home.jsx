import { Link } from "react-router";
import AppCards from "../Components/AppCards";
import Banner from "../Components/Banner";
import useApps from "../Hooks/useApps";
import LoadingSpinner from "../Components/LoadingSpinner";

const Home = () => {
  const { apps, loading } = useApps();
  const trandingApp = apps.slice(0, 8);

  return (
    <>
      {loading ? (
        <LoadingSpinner></LoadingSpinner>
      ) : (
        <div className="py-10">
          <title>Hero - Home</title>
          <Banner></Banner>
          <div className="my-5 flex flex-col justify-center items-center space-y-3 text-center">
            <h3 className="text-4xl font-bold">Tranding Apps</h3>
            <p className="text-gray-400">
              Explore All Trending Apps on the Market developed by us
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {trandingApp.map((app) => (
                <AppCards key={app.id} app={app}></AppCards>
              ))}
            </div>
          </div>
          <div className="flex justify-center items-center">
            <Link
              to={"/apps"}
              className="btn text-white border-none bg-linear-to-r from-[#632EE3]/90 to-[#9F62F2]/90"
            >
              Show All
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
