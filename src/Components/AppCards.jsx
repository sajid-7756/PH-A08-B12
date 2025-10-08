import { Download, Star } from "lucide-react";

const AppCards = ({ app }) => {
  console.log(app);
  const { image, companyName, ratingAvg, downloads } = app;
  return (
    <>
      <div className="card bg-base-100 w-84 shadow-sm hover:scale-105 transition-all duration-500 my-5 p-5 space-y-5">
        <figure className="p-2 bg-gray-300 rounded-md">
          <img className="h-52" src={image} alt={companyName} />
        </figure>
        <div>
          <h2 className="card-title">{companyName}</h2>
          <div className="flex justify-between items-center mt-2">
            <p className="px-1 rounded-md text-green-500 bg-gray-200 flex gap-1 items-center"><Download className="h-4" />{downloads}</p>
            <p className="px-1 rounded-md text-yellow-400 bg-gray-200 text-end flex gap-1 items-center"> <Star  className="h-4"/> {ratingAvg}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AppCards;
