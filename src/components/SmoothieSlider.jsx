import { motion } from "framer-motion";
import { useState } from "react";
import { smoothies } from "../smoothieData";
import Navbar from "./Navbar";

export default function SmoothieSlider() {
  const [index, setIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [direction, setDirection] = useState(1);

  const changeSlide = (dir) => {
    if (isExiting) return;

    setDirection(dir);
    setIsExiting(true);

    setTimeout(() => {
      setIndex((prev) =>
        dir === 1
          ? (prev + 1) % smoothies.length
          : (prev - 1 + smoothies.length) % smoothies.length
      );
      setIsExiting(false);
    }, 800);
  };

  return (
    <div className="relative overflow-hidden">
        <Navbar/>
      <SlideContent
        key={smoothies[index].id}
        item={smoothies[index]}
        isExiting={isExiting}
        direction={direction}
      />


      <button
        onClick={() => changeSlide(-1)}
        className="absolute right-25 bottom-20 bg-white text-black w-12 h-12 rounded-full flex items-center justify-center text-xl"
      >
        ←
      </button>

  
      <button
        onClick={() => changeSlide(1)}
        className="absolute right-10 bottom-20 bg-white text-black w-12 h-12 rounded-full flex items-center justify-center text-xl"
      >
        →
      </button>
    </div>
  );
}


function SlideContent({ item, isExiting, direction }) {
  return (
    <div
      className={`h-screen w-full flex items-center justify-center relative pt-20 overflow-hidden bg-gradient-to-br ${item.bg}`}
    >

      <motion.h1
        animate={isExiting ? { opacity: 0, y: -200 } : { opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -200 }}
        transition={{ duration: 0.6 }}
        className="absolute text-[10rem] font-black text-white tracking-tighter select-none scale-y-200"
      >
        {item.bigText}
      </motion.h1>

        {item.assets.map((asset, i) => (
             <motion.img key={i} 
             src={asset.src} 
             className={`absolute ${asset.position} w-[200px]`} 
             animate={isExiting ? { opacity: 0, y: 100 } : { opacity: 1, y: 0 }} initial={{ opacity: 0, y: 100 }} transition={{ duration: 0.6, delay: i * 0.1 }} /> ))}
  
      <motion.img
        src={item.image}
        className="w-[800px] relative z-20 drop-shadow-2xl"
        animate={
          isExiting
            ? {
                x: direction === 1 ? "-120vw" : "120vw",
                rotate: direction === 1 ? -60 : 60,
              }
            : {
                x: 0,
                rotate: 0,
                scale: 1,
                opacity: 1,
              }
        }
        initial={{
          x: direction === 1 ? "120vw" : "-120vw",
          rotate: direction === 1 ? 60 : -60,
          scale: 1,
          opacity: 1,
        }}
        transition={{
          duration: 1,
          ease: "easeInOut",
        }}
      />


      <motion.div
        animate={isExiting ? { opacity: 0, y: 100 } : { opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 100 }}
        transition={{ duration: 0.6 }}
        className="absolute bottom-10 left-20 text-white"
      >
        <h2 className="text-3xl font-bold">{item.name}</h2>
        <p className="text-white/70 text-sm mt-2 max-w-sm">
          A smooth and refreshing smoothie made with fresh fruits.
        </p>
      </motion.div>
    </div>
  );
}