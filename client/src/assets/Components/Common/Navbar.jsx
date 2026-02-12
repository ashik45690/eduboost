import { FaRegSnowflake } from "react-icons/fa";
import { MdOutlineWbSunny } from "react-icons/md";

export default function Nav({ variant, snowfallEnabled, setSnowfallEnabled }) {
  return (
    <nav className="w-full h-16 px-4 md:px-8 lg:px-12 flex items-center justify-between shadow-md bg-white fixed top-0 left-0 z-50">
      
      <h1 className="text-xl md:text-2xl font-[kangger] mt-2 text-indigo-600">
        {variant === "home" ? "EduBoost" : "EduBoost - Dashboard"}
      </h1>

      {variant === "home" && (
        <>
          {snowfallEnabled ? (
            <MdOutlineWbSunny
              className="text-yellow-500 text-xl md:text-2xl cursor-pointer"
              onClick={() => setSnowfallEnabled(false)}
            />
          ) : (
            <FaRegSnowflake
              className="text-blue-400/80 text-xl md:text-2xl cursor-pointer"
              onClick={() => setSnowfallEnabled(true)}
            />
          )}
        </>
      )}
    </nav>
  );
}
