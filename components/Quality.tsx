import React from "react";
import styles from "../styles/Home.module.css";

export default function Quality() {
  return (
    <div
      className={`${styles.quality} w-full lg:h-[60%] flex lg:flex-row sm300:flex-col sm500:flex-row items-center lg:justify-between sm300:justify-between lg:mt-8 sm500:mt-10 sm300:mt-8   `}
    >
      <div className="lg:w-[15%] sm300:w-[30%] sm500:w-[20%] h-full flex flex-col items-center justify-start ">
        <img
          className={`${styles.commitmentImage} lg:w-[60%] min-h-[80px] min-w-[120px] lg:min-h-[110px] lg:min-w-[110px] object-fill`}
src="images/list 1.jpg"          alt=""
        />
        <h1
          className={`${styles.sub} lg:text-[1.2vw] sm300:text-[12px] sm500:text-[18px] text-[#004E2B] text-center font-normal lg:leading-6  sm500:leading-6 sm300:leading-4  lg:mt-6 sm300:mt-2  `}
        >
          Commitment to Quality
        </h1>
      </div>
      <div className="lg:w-[15%] sm300:w-[30%] sm500:w-[20%] h-full flex flex-col items-center justify-start sm300:mt-6 lg:mt-0">
        <img
          className={`${styles.image} lg:w-[60%] min-h-[80px] min-w-[120px] lg:min-h-[110px] lg:min-w-[110px] object-fill`}
src="images/list 2.jpg"           alt=""
        />
        <h1
          className={`${styles.sub} lg:text-[1.2vw] sm300:text-[12px] sm500:text-[18px] text-[#004E2B] text-center font-normal lg:leading-6 sm500:leading-6 sm300:leading-4  lg:mt-6 sm300:mt-2  `}
        >
          Uncompromising Hygiene
        </h1>
      </div>{" "}
      <div className="lg:w-[15%] sm300:w-[30%] sm500:w-[20%] h-full flex flex-col items-center lg:justify-start sm500:justify-start  sm300:mt-6  lg:mt-0">
        <img
          className={`${styles.image} lg:w-[60%] min-h-[80px] min-w-[120px] lg:min-h-[110px] lg:min-w-[110px] object-fill`}
src="images/list 3.jpg"           alt=""
        />
        <h1
          className={`${styles.sub} lg:text-[1.2vw] sm300:text-[12px] sm500:text-[18px] text-[#004E2B] text-center font-normal lg:leading-6 sm500:leading-6 sm300:leading-4  lg:max-w-[100%] lg:mt-6 sm300:mt-2 sm500: `}
        >
          Safe and Environmentally Friendly
        </h1>
      </div>{" "}
      <div className="lg:w-[15%] sm300:w-[30%] sm500:w-[20%] h-full flex flex-col items-center justify-start  sm300:mt-6 lg:mt-0">
        <img
          className={`${styles.image} lg:w-[60%] min-h-[120px] min-w-[120px] lg:min-h-[110px] lg:min-w-[110px] object-fill`}
src="images/list 4.jpg"           alt=""
        />
        <h1
          className={`${styles.sub} lg:text-[1.2vw] sm300:text-[12px] sm500:text-[18px] text-[#004E2B] text-center font-normal lg:leading-6 sm500:leading-6 sm300:leading-4 lg:max-w-[80%] lg:mt-6 sm300:mt-2     `}
        >
          Customer Delight
        </h1>
      </div>{" "}
    </div>
  );
}
