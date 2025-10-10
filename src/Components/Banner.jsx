import playStore from "../assets/play-store.png";
import appleStore from "../assets/appleStore.png";
import heroImg from "../assets/hero.png";

const Banner = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="container mx-auto flex flex-col items-center justify-center text-center mt-15 space-y-5">
        <h2 className="text-5xl font-extrabold">
          We Build <br />
          <span className="text-[#632EE3]">Productive</span> Apps
        </h2>
        <p className="text-gray-400 px-5 sm:px-0">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br /> Our goal is to turn your
          ideas into digital experiences that truly make an impact.
        </p>
        <div className="space-x-5">
          <a
            href="https://play.google.com/store/games?hl=en"
            target="_blank"
            className="btn hover:bg-white"
          >
            <img className="h-5" src={playStore} alt="playstore" /> Download
          </a>
          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            className="btn hover:bg-white"
          >
            <img className="h-5" src={appleStore} alt="applestore" /> Download
          </a>
        </div>
        <div>
          <img src={heroImg} alt="heroimage" />
        </div>
      </div>
      <div className="bg-linear-to-r from-[#632EE3]/90 to-[#9F62F2]/90 py-15 w-full space-y-5">
        <h3 className="text-4xl text-white font-bold">
          Trusted by Millions, Built for You
        </h3>
        <div className="flex flex-col sm:flex-row justify-center items-center sm:gap-50 space-y-5">
          <div className="text-white space-y-3">
            <p className="text-sm text-gray-200">Total Downloads</p>
            <p className="text-5xl font-extrabold">29.6M</p>
            <p className="text-sm text-gray-200">21% more than last month</p>
          </div>
          <div className="text-white space-y-3">
            <p className="text-sm">Total Reviews</p>
            <p className="text-5xl font-extrabold">906K</p>
            <p className="text-sm text-gray-200">46% more than last month</p>
          </div>
          <div className="text-white space-y-3">
            <p className="text-sm text-gray-200">Active Apps</p>
            <p className="text-5xl font-extrabold">132+</p>
            <p className="text-sm text-gray-200">31 more will Launch</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
