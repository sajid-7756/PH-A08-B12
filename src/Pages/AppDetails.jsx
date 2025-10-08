import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import { useState } from "react";
import AppDetailS1 from "../Components/AppDetailS1";
import { toast } from "react-toastify";
import AppRatings from "../Components/AppRatings";
import AppDescription from "../Components/AppDescription";
import LoadingSpinner from "../Components/LoadingSpinner";

const AppDetails = () => {
  const [disabled, setDisabled] = useState(false);
  const { id } = useParams();
  const { apps, loading } = useApps();

  if (loading) return <LoadingSpinner></LoadingSpinner>;

  const app = apps.find((app) => app.id === parseInt(id));

  const handleDisable = () => {
    setDisabled(!disabled);
    toast(`${app.title} is successfully installed`, {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  };

  return (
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
  );
};

export default AppDetails;
