import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingTicket() {
    const [dots, setDots] = useState(".");

useEffect(() => {
  const interval = setInterval(() => {
    setDots((prev) => {
      if (prev === "...") return ".";
      return prev + ".";
    });
  }, 500);

  return () => clearInterval(interval);
}, []);
  return (
<motion.div
  animate={{
    y: [0, -8, 0],
    rotate: [0, -1, 1, 0],
  }}
  transition={{
    repeat: Infinity,
    duration: 3,
  }}
  className="
  relative
  w-[340px]
  rounded-[32px]
  bg-pink-100
  px-8
  py-6
  shadow-2xl
  "
>

{/* 左側缺口 */}
<div
  className="
  absolute
  left-[-10px]
  top-1/2
  h-6
  w-6
  -translate-y-1/2
  rounded-full
  bg-black
  "
/>

{/* 右側缺口 */}
<div
  className="
  absolute
  right-[-10px]
  top-1/2
  h-6
  w-6
  -translate-y-1/2
  rounded-full
  bg-black
  "
/>

  {/* 貼紙 */}
  <div className="absolute -top-3 -left-2 text-2xl">
    🎀
  </div>

      <div className="absolute -top-3 -right-2 text-2xl">
        ⭐
      </div>

      {/* 標題 */}
      <div className="text-center">

        <p className="text-xs tracking-[4px] text-pink-500">
          FAN CONCERT
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          GUMAYUSI DAY
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          ENTRY PASS
        </p>

      </div>

      {/* 虛線 */}
      <div className="
      my-6
      border-t-2
      border-dashed
      border-pink-300
      "/>

      {/* 進度 */}
      <div>

        <p
className="
mb-2
text-sm
font-semibold
tracking-wide
text-pink-600
">
  NOW ENTERING{dots}
</p>

        <div className="
        h-3
        overflow-hidden
        rounded-full
        bg-white
        ">

          <motion.div
            animate={{
              width:["0%","100%"]
            }}
            transition={{
              repeat:Infinity,
              duration:4
            }}
            className="
            h-full
            rounded-full
            bg-pink-400
            "
          />

        </div>

      </div>

      {/* 下方票根 */}
      <div className="
      mt-6
      border-t-2
      border-dashed
      border-pink-300
      pt-4
      ">

        <div className="
        text-center
        font-mono
        text-xs
        tracking-[4px]
        ">
          ||||| || |||| |||||
        </div>

      </div>

    </motion.div>
  );
}