import appError from "../assets/App-Error.png";

const DetailError = () => {
  return (
    <div className="flex flex-col gap-5 justify-center items-center h-[calc(100vh-285px)]">
      <img src={appError} alt="" />
      <h3 className="text-5xl text-red-500 font-bold">App Not Found</h3>
    </div>
  );
};

export default DetailError;
