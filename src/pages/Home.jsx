
import landingOne from '../assets/img/LandingImg/landing/one.png'
import landingTwo from '../assets/img/LandingImg/landing/two.png'


import userOne from "../assets/img/LandingImg/users/userOne.png";
import userTwo from "../assets/img/LandingImg/users/userTwo.png";
import userThree from "../assets/img/LandingImg/users/userThree.png";
import { useState } from "react";

import { Link } from 'react-router-dom'

import Slider from '../Components/Slider';


const shopData = [
  {
    id: 1,
    slug: "urban-threads",
    name: "Urban Threads",
    description: "Streetwear",
    rating: "4.8",
    time: "2-3 days",
    cover_image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&auto=format",
    profile_image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=100&auto=format",
  },
  {
    id: 2,
    slug: "luxe-label",
    name: "Luxe Label",
    description: "Premium Fashion",
    rating: "4.9",
    time: "1-2 days",
    cover_image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format",
    profile_image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&auto=format",
  },
  {
    id: 3,
    slug: "denim-co",
    name: "Denim Co.",
    description: "Jeans & Casuals",
    rating: "4.6",
    time: "3-4 days",
    cover_image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&auto=format",
    profile_image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=100&auto=format",
  },
  {
    id: 4,
    slug: "ethnic-roots",
    name: "Ethnic Roots",
    description: "Traditional Wear",
    rating: "4.7",
    time: "2-4 days",
    cover_image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format",
    profile_image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=100&auto=format",
  },
  {
    id: 5,
    slug: "sport-zone",
    name: "Sport Zone",
    description: "Sportswear",
    rating: "4.5",
    time: "1-3 days",
    cover_image: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=600&auto=format",
    profile_image: "https://images.unsplash.com/photo-1556906781-9a412961a28c?w=100&auto=format",
  },
  {
    id: 6,
    slug: "minimal-wear",
    name: "Minimal Wear",
    description: "Minimalist Style",
    rating: "4.7",
    time: "2-3 days",
    cover_image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&auto=format",
    profile_image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=100&auto=format",
  },
];

const slides = [
    {
        id: 1,
        message:
            "I was able to start my business from scratch thanks to [Your Website Name]. The platform is incredibly intuitive, and I had my store up and running in no time!",
        user: {
            name: "Lana Rhoades",
            img: userOne,
            status: "Shopper",
        },
    },
    {
        id: 2,
        message:
            "I was able to start my business from scratch thanks to [Your Website Name]. The platform is incredibly intuitive, and I had my store up and running in no time!",
        user: {
            name: "Sarah Taylor",
            img: userTwo,
            status: "Shopper",
        },
    },
    {
        id: 3,
        message:
            "I was able to start my business from scratch thanks to [Your Website Name]. The platform is incredibly intuitive, and I had my store up and running in no time!",
        user: {
            name: "Ben Stokes",
            img: userThree,
            status: "Shopper",
        },
    },
];

function Home() {
    
    

    return (
        <>
            <section className="h-[732px] w-full bg-hero-img-mobile md:bg-hero-img bg-no-repeat bg-cover bg-center">
                <div className="px-4.25 lg:px-16 xl:px-[4.7rem]">
                    <div className="h-[732px] w-full max-w-7xl mx-auto flex items-start justify-center md:justify-start md:items-center pt-[66px] md:pt-0">
                        <div className="flex flex-col gap-7.5 md:gap-12">
                            <div className="flex items-center flex-col gap-3 md:gap-6">
                                <h1 className="font-Manrope font-extrabold text-heading-two md:text-main-heading text-dark max-w-lg text-center md:text-left">
                                    Shop Your Favorite Brands, All in One Place.
                                </h1>
                                <p className="font-Manrope font-normal text-medium md:text-extra-medium text-center md:text-left text-dark max-w-[339px] md:max-w-[470px]">
                                    Discover a world of products from multiple
                                    stores—convenient, fast, and secure.
                                </p>
                            </div>
                            <div className="flex justify-center md:justify-start">
                                <Link
                                    to="/shops"
                                    className="w-full md:w-auto black-btn py-3.75 px-11.5 rounded-xl font-Manrope font-semibold text-extra-medium text-center"
                                >
                                    Shop Now
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="px-4.25 lg:px-16 xl:px-[4.7rem]">
                <div className="w-full max-w-7xl mx-auto">
                    <div className="mt-18 md:mt-34 flex flex-col gap-7.5 md:gap-17.5">
                        <div className="w-full flex justify-center">
                            <div className="flex flex-col gap-3 md:gap-4.25">
                                <h2 className="font-Manrope font-extrabold text-heading-four text-dark text-center">
                                    Shops Near Your
                                </h2>
                                <p className="font-Manrope font-normal text-extra-medium text-light-dark max-w-lg text-center">
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elit, sed do eiusmod tempor
                                    incididunt ut labore.
                                </p>
                            </div>
                        </div>
                        {/* shop cards  */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7.5">
                            {shopData.map((shop) => (
                                <Link
                                    to={`/shop/${shop?.slug}`}
                                    key={shop?.id}
                                    className="rounded-6.5xl bg-white border border-grey cursor-pointer"
                                >
                                    <div className="max-h-[235px] h-[235px] relative">
                                        <div className="max-h-[205px] h-[205px] w-full rounded-tl-6.5xl rounded-tr-6.5xl relative">
                                            <img
                                                className="h-full w-full rounded-tl-6.5xl rounded-tr-6.5xl"
                                                src={shop?.cover_image}
                                                alt=""
                                            />
                                            <div className="absolute top-[15px] right-[15px]">
                                                <div className="h-[48px] w-[48px] rounded-full bg-white flex justify-center items-center group cursor-pointer">
                                                    <svg
                                                        width="20"
                                                        height="20"
                                                        className={`stroke-dark group-hover:stroke-red group-hover:fill-red`}
                                                        viewBox="0 0 20 20"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            clipRule="evenodd"
                                                            d="M9.77359 18.8538C7.71722 17.5179 5.80421 15.9456 4.0688 14.1652C2.84873 12.8829 1.9199 11.3198 1.35346 9.59539C0.334136 6.25031 1.52477 2.42083 4.85685 1.28752C6.60805 0.692435 8.52064 1.03255 9.9963 2.20148C11.4725 1.03398 13.3844 0.693978 15.1357 1.28752C18.4678 2.42083 19.667 6.25031 18.6477 9.59539C18.0813 11.3198 17.1524 12.8829 15.9324 14.1652C14.197 15.9456 12.2839 17.5179 10.2276 18.8538L10.0049 19L9.77359 18.8538Z"
                                                            // stroke="#121212"
                                                            strokeWidth="1.5"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="absolute left-[30px] bottom-0">
                                            <div className="h-[60px] w-[60px] border-2 border-white rounded-xl bg-[#f3f3f3] shadow-custom-background flex justify-center items-center">
                                                {/* <span>
                                                    <svg
                                                        width="30"
                                                        height="26"
                                                        viewBox="0 0 30 26"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <path
                                                            d="M3.14339 13.0287L15 13.0287L13.4559 15.8411C10.6985 20.8344 5.56985 23.9338 0 23.9338L0 26H13.5662C17.9779 26 22.0588 23.3598 23.989 19.17L26.8566 12.9713H15L16.5441 10.1589C19.3015 5.16556 24.4301 2.06622 30 2.06622V0L16.4338 0C12.0221 0 7.94117 2.64017 6.01103 6.83002L3.14339 13.0287Z"
                                                            fill="#4149FF"
                                                        />
                                                    </svg>
                                                </span> */}
                                                <img
                                                    className="h-full w-full rounded-xl"
                                                    src={shop?.profile_image}
                                                    alt=""
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-7.5 flex flex-col gap-2.5">
                                        <div className="w-full flex justify-between gap-3.75 items-center">
                                            <h5 className="font-Manrope font-semibold text-large text-dark">
                                                {shop?.name}
                                            </h5>
                                            <div className="flex gap-1.5 items-center">
                                                <svg
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 18 18"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path
                                                        d="M8.42759 0.39868C8.61901 -0.132892 9.38099 -0.132894 9.57241 0.398678L11.6265 6.10288C11.7126 6.34188 11.9418 6.50156 12.1989 6.50156H17.3914C17.9743 6.50156 18.2225 7.23297 17.7572 7.57931L13.4652 10.7736C13.2672 10.9209 13.1799 11.1722 13.2446 11.4083L14.8418 17.2419C14.9932 17.7947 14.3478 18.222 13.8866 17.8745L9.36883 14.4699C9.15108 14.3058 8.84894 14.3058 8.63124 14.4699L4.11584 17.8744C3.65476 18.222 3.00936 17.7949 3.1605 17.2421L4.75561 11.4082C4.82017 11.1721 4.73283 10.921 4.53494 10.7737L0.242812 7.57931C-0.222547 7.23297 0.0257196 6.50156 0.608638 6.50156H5.80111C6.0582 6.50156 6.28745 6.34189 6.37352 6.10288L8.42759 0.39868Z"
                                                        fill="#FFB400"
                                                    />
                                                </svg>
                                                <p className="font-plus-jakarta-sans font-semibold text-medium text-dark">
                                                    {shop?.rating}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <p className="font-Manrope font-normal text-medium text-light-dark">
                                                {shop?.description}
                                            </p>
                                            <div className="flex items-center gap-2.5">
                                                <span className="h-[6px] w-[6px] rounded-full bg-light-dark"></span>
                                                <p className="font-Manrope font-normal text-medium text-light-dark">
                                                    {shop?.time}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <div className="flex justify-center">
                            <Link
                                to="/shops"
                                className="w-full md:w-auto black-btn py-3.75 px-11.5 rounded-xl font-Manrope font-semibold text-extra-medium text-center"
                            >
                                View All Shop
                            </Link>
                        </div>
                    </div>
                    <div className="mt-18 md:mt-34 grid grid-cols-1 md:grid-cols-2 gap-4.25 md:gap-7.5">
                        <div className="min-h-[339px] md:min-h-[630px]  w-full rounded-xl">
                            <img
                                className="h-full w-full rounded-6.5xl"
                                src={landingOne}
                                alt=""
                            />
                        </div>
                        <div className="rounded-6.5xl bg-[#EEF0FF] py-7.5 px-4.25 md:p-15 flex items-center">
                            <div className="flex items-center flex-col gap-3 md:gap-6">
                                <h4 className="font-Manrope font-extrabold text-2.25xl lg:text-heading-four text-dark max-w-lg">
                                    We Made Online Shopping Easy
                                </h4>
                                <p className="font-Manrope font-normal text-medium lg:text-extra-medium text-light-dark">
                                    We believe in giving everyone the
                                    opportunity to turn their passion into a
                                    business. Our platform empowers individuals
                                    and small businesses to create their own
                                    stores, reach customers worldwide, and
                                    thrive in a competitive marketplace.
                                    <br /> <br /> We are providing a seamless
                                    experience for both sellers and shoppers
                                    together.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-18 md:mt-34 grid grid-cols-1 md:grid-cols-2 gap-4.25 md:gap-7.5">
                        <div className="order-2 md:order-1 rounded-6.5xl bg-[#FFEEE5] px-4.25 py-7.5  lg:p-15 flex items-center">
                            <div className="flex items-center">
                                <div className="flex flex-col gap-12">
                                    <div className="flex flex-col gap-6">
                                        <h4 className="font-Manrope font-extrabold text-2.25xl lg:text-heading-four text-dark max-w-lg">
                                            Why Sell With Us?
                                        </h4>
                                        <div className="flex flex-col gap-4.25">
                                            <div className="flex gap-4">
                                                <div className="h-[30px] flex items-center">
                                                    <svg
                                                        width="20"
                                                        height="20"
                                                        viewBox="0 0 20 20"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <rect
                                                            x="0.5"
                                                            y="0.5"
                                                            width="19"
                                                            height="19"
                                                            rx="9.5"
                                                            stroke="#131314"
                                                        />
                                                        <path
                                                            d="M7 10L9.25 12L13 8"
                                                            stroke="#131314"
                                                            strokeWidth="1.5"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                </div>
                                                <div className="max-w-[474px]">
                                                    <span className="font-Manrope font-semibold text-medium lg:text-extra-medium text-dark">
                                                        Easy Store Setup:&nbsp;
                                                    </span>
                                                    <span className="font-Manrope font-normal text-medium lg:text-extra-medium text-light-dark">
                                                        Launch your online store
                                                        in minutes with our
                                                        user-friendly tools.
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex gap-4">
                                                <div className="h-[30px] flex items-center">
                                                    <svg
                                                        width="20"
                                                        height="20"
                                                        viewBox="0 0 20 20"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <rect
                                                            x="0.5"
                                                            y="0.5"
                                                            width="19"
                                                            height="19"
                                                            rx="9.5"
                                                            stroke="#131314"
                                                        />
                                                        <path
                                                            d="M7 10L9.25 12L13 8"
                                                            stroke="#131314"
                                                            strokeWidth="1.5"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                </div>
                                                <div className="max-w-[474px]">
                                                    <span className="font-Manrope font-semibold text-medium lg:text-extra-medium text-dark">
                                                        Flexible Selling
                                                        Options:&nbsp;
                                                    </span>
                                                    <span className="font-Manrope font-normal text-medium lg:text-extra-medium text-light-dark">
                                                        Whether you want to sell
                                                        products as a one-time
                                                        purchase or offer
                                                        subscription services,
                                                        we’ve got you covered.
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex gap-4">
                                                <div className="h-[30px] flex items-center">
                                                    <svg
                                                        width="20"
                                                        height="20"
                                                        viewBox="0 0 20 20"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <rect
                                                            x="0.5"
                                                            y="0.5"
                                                            width="19"
                                                            height="19"
                                                            rx="9.5"
                                                            stroke="#131314"
                                                        />
                                                        <path
                                                            d="M7 10L9.25 12L13 8"
                                                            stroke="#131314"
                                                            strokeWidth="1.5"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                </div>
                                                <div className="max-w-[474px]">
                                                    <span className="font-Manrope font-semibold text-medium lg:text-extra-medium text-dark">
                                                        Comprehensive
                                                        Analytics:&nbsp;
                                                    </span>
                                                    <span className="font-Manrope font-normal text-medium lg:text-extra-medium text-light-dark">
                                                        Gain insights into your
                                                        store’s performance with
                                                        our detailed analytics.
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <Link
                                            to="/seller/register"
                                            className="w-full lg:w-auto py-3.75 px-11.5 rounded-xl black-btn font-Manrope font-semibold text-extra-medium text-center"
                                        >
                                            Get Started
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="order-1 md:order-2 min-h-[339px]  md:min-h-[630px] md:h-auto w-full rounded-xl ">
                            <img
                                className="h-full w-full rounded-6.5xl"
                                src={landingTwo}
                                alt=""
                            />
                        </div>
                    </div>

                    <div className="mt-18 md:mt-34 flex flex-col gap-17.5 h-full">
                        <div className="w-full flex justify-center">
                            <div className="flex flex-col gap-4.25">
                                <h2 className="font-Manrope font-extrabold text-heading-four text-dark text-center">
                                    Loved by Our Users
                                </h2>
                                <p className="font-Manrope font-normal text-extra-medium text-light-dark max-w-lg text-center">
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elit, sed do eiusmod tempor
                                    incididunt ut labore.
                                </p>
                            </div>
                        </div>
                        {/* for  slider  */}
                        {/* <div className="flex flex-col gap-17.5">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7.5">
                                {slides.map((slide, index) => (
                                    <div
                                        key={slide.id}
                                        className={`py-11.5 px-7.5 rounded-6.5xl border border-grey flex flex-col gap-11.5 ${
                                            active === index
                                                ? " transition-all duration-300 border-transparent shadow-seller-form-shadow"
                                                : ""
                                        }`}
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
                                                active === index
                                                    ? "bg-dark"
                                                    : "bg-grey "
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
                        </div> */}

                        <div className="">
                            <Slider />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default Home;
