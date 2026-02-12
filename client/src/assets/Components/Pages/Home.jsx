import { useState } from "react";
import Nav from "../Common/Navbar";
import Hero from "../Sections/Hero";
import { ChristmasEffects } from "react-christmas-effects";
import "react-christmas-effects/dist/index.css";
import Snowfall from "react-snowfall";

export default function Home({ children }) {
  const [snowfallEnabled, setSnowfallEnabled] = useState(true);

  return (
    <div className="min-w-screen min-h-screen ">
      <div>
        {snowfallEnabled && (
          <div className="fixed inset-0 z-[9999] pointer-events-none">
            <Snowfall />
          </div>
        )}
      </div>
      <header>
        <Nav
          variant={"home"}
          snowfallEnabled={snowfallEnabled}
          setSnowfallEnabled={setSnowfallEnabled}
        />
      </header>

      <main>
        <Hero />
      </main>
    </div>
  );
}
