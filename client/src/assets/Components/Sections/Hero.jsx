import hero1 from "../../Materials/hero1.jpg";
import hero2 from "../../Materials/hero2.jpg";
import Button from "../Common/Button";
import { FcGoogle } from "react-icons/fc";

export default function Hero() {
  return (
    <div className="w-full min-h-screen flex items-center pt-20 pb-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 px-4 md:px-6">
        
        {/* Text Section */}
        <div className="text-center lg:text-left flex flex-col justify-centerv relative">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Best Learning <br />
            <span className="text-indigo-600">Education Platform</span> <br />
            in The World
          </h1>

          <p className="mt-3 md:mt-5 text-gray-600 max-w-md mx-auto lg:mx-0 leading-relaxed">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas
            laboriosam suscipit velit molestias asperiores delectus voluptatum!
          </p>

          <div className="mt-4 md:mt-5 flex justify-center lg:justify-start">
            <Button variant="primary" icon={<FcGoogle />} />

            
          </div>
      
          
        </div>

        
        <div className="flex justify-center mt-3 md:mt-10 lg:mt-0">
          <div className="relative w-[260px] md:w-[320px] h-[420px]">
            
            
            <img
              src={hero1}
              alt=""
              className="w-full h-full object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
            />

            
            <svg
              className="absolute -top-6 left-1/2 -translate-x-1/2 hidden md:block"
              width="60"
              height="10"
              viewBox="0 0 60 10"
              fill="none"
            >
              <path
                d="M0 5C5 0 15 0 20 5C25 10 35 10 40 5C45 0 55 0 60 5"
                stroke="#6366F1"
                strokeWidth="2"
              />
            </svg>

            
            <img
              src={hero2}
              alt=""
              className="absolute -right-6 md:-right-12 -bottom-6 md:-bottom-10 w-44 h-56 md:w-52 md:h-64 object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
            />

            
            <svg
              className="absolute -bottom-14 left-1/2 -translate-x-1/2 hidden md:block"
              width="60"
              height="10"
              viewBox="0 0 60 10"
              fill="none"
            >
              <path
                d="M0 5C5 0 15 0 20 5C25 10 35 10 40 5C45 0 55 0 60 5"
                stroke="#6366F1"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
