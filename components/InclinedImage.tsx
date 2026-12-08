import React from 'react'
import styles from "../styles/Home.module.css";


export default function InclinedImage() {
  return (
    <div className="lg:w-[38%] sm300:w-[80%] lg:h-full sm300:h-[50%] sm500:h-full lg:flex  flex-col items-center justify-center relative sm500:mb-10 sm300:mb-0 lg:mt-0">
    <img
src='images/Rectangle 40.jpg'      alt=""
      className={` absolute lg:top-[10%] sm300:top-[8%] sm500:top-[20%]  lg:w-[75%] sm300:w-[70%] sm500:w-[60%] sm500:h-[50%] lg:h-[60%] sm300:h-[50%] lg:right-0 sm300:right-[0%] sm500:right-[7%] rounded-2xl z-[100]`}
    />
    <img
src='images/Rectangle 41.jpg'       alt=""
      className={` lg:w-[75%] lg:h-[60%] sm300:h-[50%] sm300:w-[70%]  absolute lg:bottom-[10%] sm500:w-[60%] sm500:h-[50%] sm500:bottom-0  sm300:bottom-[15%] lg:right-[20%] sm500:left-[5%] sm300:left-0 lg:left-[0%] sm300:right-[27%] rounded-2xl   `}
    />
  </div>
  )
}
