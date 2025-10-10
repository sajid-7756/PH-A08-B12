import { Link } from "react-router";
import appError from "../assets/App-Error.png";

const DetailError = () => {
  return (
    <div className="flex flex-col gap-5 justify-center items-center h-[calc(100vh-285px)] my-20 sm:my-0">
      <title>Error: App Not Found</title>
      <img src={appError} alt="" />
      <h3 className="text-5xl text-red-500 font-bold">App Not Found</h3>
      <Link
        to={"/"}
        className="btn border-none text-white bg-linear-to-r from-[#632EE3]/80 to-[#9F62F2]/80"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default DetailError;
