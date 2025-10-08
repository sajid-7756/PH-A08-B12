import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import { useState } from "react";
import AppDetailS1 from "../Components/AppDetailS1";
import { toast } from "react-toastify";
import AppRatings from "../Components/AppRatings";

const AppDetails = () => {
  const [disabled, setDisabled] = useState(false);
  const { id } = useParams();
  const { apps } = useApps();
  const app = apps.find((app) => app.id === parseInt(id));

  const {
    title,
    companyName,
    description,
    downloads,
    image,
    ratingAvg,
    reviews,
    size,
  } = app || {};

  const handleDisable = () => {
    setDisabled(!disabled);
    toast(`${title} is succesfully installed`, {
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
    <div className="container mx-auto my-5 px-5 sm:px-0  w-full">
      <AppDetailS1
        app={app}
        handleDisable={handleDisable}
        disabled={disabled}
      ></AppDetailS1>
      <div className="w-full h-[300px] sm:h-[400px] mt-5">
        <AppRatings app={app}></AppRatings>
      </div>
    </div>
  );
};

export default AppDetails;
