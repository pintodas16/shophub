import { useState } from "react";

import userOne from "../assets/img/LandingImg/users/userOne.png";
import userTwo from "../assets/img/LandingImg/users/userTwo.png";
import userThree from "../assets/img/LandingImg/users/userThree.png";   



const slides = [
    {
        id: 1,
        message:
            "I was able to start my business from scratch thanks to [Your Website Name]. The platform is incredibly intuitive, and I had my store up and running in no time!",
        user: {
            name: "Sarah Taylor",
            img: userOne,
            status: "Shopper",
        },
    },
    {
        id: 2,
        message:
            "I was able to start my business from scratch thanks to [Your Website Name]. The platform is incredibly intuitive, and I had my store up and running in no time!",
        user: {
            name: "Ben Stokes",
            img: userTwo,
            status: "Shopper",
        },
    },
    {
        id: 3,
        message:
            "I was able to start my business from scratch thanks to [Your Website Name]. The platform is incredibly intuitive, and I had my store up and running in no time!",
        user: {
            name: "Lana Rhoades",
            img: userThree,
            status: "Shopper",
        },
    },
];

function Slider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const length = slides.length;

    // Handle Next Button Click
    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % length);
    };

    // Handle Prev Button Click
    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + length) % length);
    };

    const getPositionClass = (index) => {
        if (index === activeIndex) {
            return "translate-x-0 z-20 scale-100 shadow-seller-form-shadow border-transparent"; // Center slide (active)
        } else if (index === (activeIndex + 1) % length) {
            return "translate-x-[110%] z-10 scale-100  border-grey "; // Right slide
        } else if (index === (activeIndex - 1 + length) % length) {
            return "translate-x-[-110%] z-10 scale-100  border-grey"; // Left slide
        }
        return "opacity-0"; // Hidden slides (if any)
    };

    const handleDot = (index) => {
        setActiveIndex(index);
        getPositionClass(index);
    };

    return (
        <div className="flex flex-col gap-7.5">
            {/* Slides for large screen Container */}
            <div className="hidden lg:block">
                <div className="relative  lg:min-h-[380px] xl:min-h-[340px] flex items-center justify-center w-full">
                    {slides.map((slide, index) => (
                        <div
                            key={index}
                            className={`absolute transition-transform duration-500 ease-in-out w-[31.3%] max-w-[410px]  h-full  bg-white  py-11.5 px-7.5 rounded-6.5xl border mx-5 ${getPositionClass(
                                index
                            )}`}
                        >
                            <div className="h-full flex  flex-col gap-11.5">
                                <p className="font-Manrope font-normal text-extra-medium text-light-dark text-wrap">{`"${slide.message}"`}</p>
                                <div className="flex items-center gap-4">
                                    <div className="h-16 w-16 rounded-full overflow-hidden">
                                        <img
                                            className="h-full w-full object-cover"
                                            src={slide.user.img}
                                            alt={slide.user.name}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <h6 className="font-Manrope font-semibold text-heading-six text-[#131314]">
                                            {slide.user.name}
                                        </h6>
                                        <p className="font-Manrope font-normal text-1.5xs text-[#414145]">
                                            {slide.user.status}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* slides for small screen   */}
            <div className="grid grid-cols-1 gap-7.5 lg:hidden">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`py-11.5 px-7.5 rounded-6.5xl border border-grey flex flex-col gap-11.5`}
                    >
                        <p className="font-Manrope font-normal text-extra-medium text-light-dark">
                            {`"${slide.message}"`}
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="h-[64px] w-[64px] rounded-full">
                                <img
                                    className="h-full w-full rounded-full"
                                    src={slide.user.img}
                                    alt={slide.user.name}
                                />
                            </div>
                            <div className="flex flex-col gap-3">
                                <h6 className="font-Manrope font-semibold text-heading-six text-[#131314]">
                                    {slide.user.name}
                                </h6>
                                <p className="font-Manrope font-normal text-1.5xs text-[#414145]">
                                    {slide.user.status}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {/* Navigation Buttons */}

            <div className="hidden  lg:flex justify-center items-center gap-7.5">
                <button
                    onClick={handlePrev}
                    className="rounded-xl border border-grey h-[60px] w-[60px] flex items-center justify-center hover:bg-dark group transition-all duration-300"
                >
                    <svg
                        className={`stroke-dark group-hover:stroke-white`}
                        width="8"
                        height="14"
                        viewBox="0 0 8 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M7 1L1 7L7 13"
                            // stroke="#D2D2D2"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
                <div className="flex gap-4.25">
                    {slides.map((slide, index) => (
                        <div
                            onClick={() => handleDot(index)}
                            key={slide.id}
                            className={`h-3 w-3 rounded-full cursor-pointer ${
                                activeIndex === index ? "bg-dark" : "bg-grey "
                            }`}
                        ></div>
                    ))}
                </div>
                <button
                    onClick={handleNext}
                    className="rounded-xl border border-grey h-[60px] w-[60px] flex items-center justify-center hover:bg-dark transition-all duration-300 group"
                >
                    <svg
                        className={`stroke-dark group-hover:stroke-white`}
                        width="8"
                        height="14"
                        viewBox="0 0 8 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M1 1L7 7L1 13"
                            // stroke="#121212"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default Slider;
