import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import { useState } from "react";
import AppDetailS1 from "../Components/AppDetailS1";
import AppRatings from "../Components/AppRatings";
import AppDescription from "../Components/AppDescription";
import LoadingSpinner from "../Components/LoadingSpinner";
import { setInstalled } from "../Utilities/localStorage";

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useApps();
  const [disabled, setDisabled] = useState(false);

  const app = apps.find((app) => app.id === parseInt(id));

  const handleDisable = () => {
    setDisabled(!disabled);
    setInstalled(app);
  };

  return (
    <>
      {loading ? (
        <LoadingSpinner></LoadingSpinner>
      ) : (
        <div className="container mx-auto my-5 px-5 sm:px-0 w-full">
          <AppDetailS1
            app={app}
            handleDisable={handleDisable}
            disabled={disabled}
          />
          <div className="w-full h-[300px] sm:h-[400px] mt-5">
            <AppRatings app={app} />
          </div>
          <AppDescription app={app}></AppDescription>
        </div>
      )}
    </>
  );
};

export default AppDetails;
