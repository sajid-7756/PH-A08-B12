import { Link } from "react-router";

const NoFoundMsg = () => {
  return (
    <div className="text-5xl font-bold flex flex-col items-center gap-7 my-65">
      <h3>No Apps Found</h3>
      <Link
        to={"/apps"}
        className="btn bg-linear-to-r from-[#632EE3]/80 to-[#9F62F2]/80"
      >
        Show All Apps
      </Link>
    </div>
  );
};

export default NoFoundMsg;
