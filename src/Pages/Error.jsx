import error from '../assets/error-404.png'
const Error = () => {
  return (
    <div className="h-full pt-20 flex flex-col justify-center items-center space-y-5">
        <img src={error} alt="error" />
        <h2 className='text-5xl text-[#632EE3] font-bold'>Page Not Found</h2>
    </div>
  );
};

export default Error;
