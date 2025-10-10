import { Link } from "react-router";
import error from "../assets/error-404.png";

const Error = () => {
  return (
    <div className="h-full pt-20 py-20 sm:my-0 flex flex-col justify-center items-center space-y-5 px-5 sm:px-0 text-center">
      <title>Error 404</title>
      <img src={error} alt="error" />
      <h2 className="text-5xl text-[#632EE3] font-bold">Page Not Found</h2>
      <div className="space-x-5">
        <Link
          to={"/"}
          className="text-white btn border-none bg-linear-to-r from-[#632EE3]/80 to-[#9F62F2]/80"
        >
          Back to Home
        </Link>
        <Link to={"/apps"} className="btn text-[#632EE3]">
          Browse Apps
        </Link>
      </div>
    </div>
  );
};

export default Error;
