import AppCards from "../Components/AppCards";
import Banner from "../Components/Banner";
import useApps from "../Hooks/useApps";

const Home = () => {
  const { apps } = useApps();
  const trandingApp = apps.slice(0, 8);

  return (
    <>
      <Banner></Banner>
      <div className="my-10 flex flex-col justify-center items-center space-y-3">
        <h3 className="text-4xl font-bold">Tranding Apps</h3>
        <p className="text-gray-400">
          Explore All Trending Apps on the Market developed by us
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {trandingApp.map((app) => (
            <AppCards key={app.id} app={app}></AppCards>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
