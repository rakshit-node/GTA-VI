import { useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import "./App.css";
import "remixicon/fonts/remixicon.css";

function App() {
  const [content, setContent] = useState(false);
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.to(".vi-mask-group", {
      rotate: 10,
      ease: "power4.easeInOut",
      duration: 2,
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setContent(true);
          this.kill();
        }
      },
    });
  }, []);
  useGSAP(() => {
    
    const main = document.querySelector(".main");

    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".main",{
        scale:1,
        rotate:0,
        duration: 1,
        ease: "expo.easeInOut",
      })
      gsap.to(".main .text", {
        x: `${xMove * 0.2}%`,
      });
      gsap.to(".sky", {
        x: `${xMove}`,
      });
      gsap.to(".bg", {
        x: `${xMove * 0.3}%`,
      });
    });
  }, [content]);

  return (
    <>
      <div className=" svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen  overflow-hidden">
        <svg
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full object-cover"
        >
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className=" vi-mask-group origin-center">
                <text
                  x="50%"
                  y="50%"
                  fontSize="200"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                  className="border"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>

          <image
            href="./bg.png"
            width="100%"
            height="100%"
            mask="url(#viMask)"
          />
        </svg>
      </div>
      {content && (
        <div className="main w-full h-screen rotate-[10deg] scale-[1.7]">
          <div className="imagesDiv relative w-full h-screen overflow-hidden">
            <header className="absolute flex top-0 left-0 w-full z-20 py-4 px-10 text-white">
              <div className="lines flex flex-col gap-1 text-shadow-sm">
                <div className="line w-10 h-1 bg-white mt-0.5"></div>
                <div className="line w-8 h-1 bg-white mt-0.5"></div>
                <div className="line w-5 h-1 bg-white mt-0.5"></div>
              </div>
              <p className="text-2xl font-bold ml-1 text-shadow-2xs">
                Rockstar
              </p>
              <img
                src="./GTA6-Logo.png"
                alt="GTA6 Logo"
                className=" h-20 ml-auto"
              />
            </header>
            <img
              className="absolute sky scale-[1.5] top-0 left-0 w-full h-full object-cover"
              src="./sky.png"
              alt=""
            ></img>
            <img
              className="absolute bg scale-[1.5] top-0 left-0 w-full h-full object-cover"
              src="./bg.png"
              alt=""
            ></img>
            <div className="text text-white absolute top-0 left-135">
              <h1 className="text-8xl ml-20">grand</h1>
              <h1 className="text-8xl ml-40">theft</h1>
              <h1 className="text-8xl ml-20">auto</h1>
            </div>
            <img
              className="absolute character bottom-[-300px] left-120 h-225"
              src="./girlbg.png"
              alt=""
            ></img>

            <footer className="absolute flex bottom-0 left-0 w-full h-18 z-20 bg-gradient-to-t from-black to-transparent  ">
              <div className="flex item-center px-5 py-5 gap-2">
                <i className="ri-arrow-down-line text-white text-2xl"></i>
                <p className="text-lg text-white">Scroll Down</p>
              </div>
              <img
                className="h-15 absolute left-1/2 -translate-x-1/2 h-14 py-2"
                src="./ps5.png"
                alt=""
              ></img>
              <img
                
                src="./logo18.png"
                alt="GTA6 Logo"
                className=" h-20 px-10 pb-[20px] ml-auto"
              />
            </footer>
          </div>
          <div className="charcterDiv w-full h-screen bg-black flex items-center justify-center gap-10">
            <div className="w-1/2 px-20 py-20">
              <img
                className="ml-20 w-100"
                src="./character.png"
                alt="Character"
              ></img>
            </div>
            <div className="text-white w-1/2 px-2- py-20 pr-20 flex flex-col">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged. It was
              popularised in the 1960s with the release of Letraset sheets
              containing Lorem Ipsum passages, and more recently with desktop
              publishing software like Aldus PageMaker including versions of
              Lorem Ipsum.
              <button className="mt-5 w-40 px-5 py-4 bg-yellow-500 text-black font-bold">
                DOWNLOAD
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
