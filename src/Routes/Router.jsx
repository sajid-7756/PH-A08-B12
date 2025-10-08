import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";
import AppDetails from "../Pages/AppDetails";
import DetailError from "../Pages/DetailError";
import Error from "../Pages/Error";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/apps",
        Component: Apps,
      },
      {
        path: "/apps/:id",
        Component: AppDetails,
        errorElement: <DetailError></DetailError>,
      },
      {
        path: "installation",
        Component: Installation,
      },
      {
        path: "*",
        Component: Error,
      },
    ],
  },
]);

export default router;
