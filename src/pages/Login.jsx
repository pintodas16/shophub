import Img from "../assets/img/authentication/auth.png";
import GoogleIcon from "../assets/img/authentication/google.png";
import AppleIcon from "../assets/img/authentication/apple.png";
import { Link } from "react-router-dom";
import InputText from "../Components/InputText";
import InputPassword from "../Components/InputPassword";
import Checkbox from "../Components/UI/Checkbox";
import Title from "../Components/Title";
import Logo from "../Components/UI/Logo";
import InputError from "../Components/UI/InputError";
import HideIcon from "../Components/UI/HideIcon";
import { useState } from "react";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
    } catch (error) {}
  };



  return (
    // <div className="bg-[#FAFAFA] h-screen px-10 lg:px-16 xl:px-[4.7rem]">
    //     <div className="max-w-7xl mx-auto py-10">
    //         <div className="grid grid-cols-2 gap-19">
    //             <div className=" max-w-[35.625rem] self-center  sm:justify-self-center lg:justify-self-auto col-span-2 lg:col-span-1">
    //                 <div className="flex flex-col gap-10">
    //                     <Logo />
    //                     {/* form  */}
    //                     <div className="bg-white rounded-6.5xl p-7.5 shadow-shadow-one flex flex-col gap-7.5">
    //                         <Title
    //                             title="Sign In"
    //                             content="Welcome back! please enter your details"
    //                         />
    //                         <form onSubmit={submit}>
    //                             <div className="flex flex-col gap-4.25">
    //                                 <InputText
    //                                     type="text"
    //                                     label="Email Address"
    //                                     placeholder="Email address"
    //                                     value={data.email}
    //                                     onChange={(e) =>
    //                                         setData("email", e.target.value)
    //                                     }
    //                                 />
    //                                 <InputError message={errors.email} />

    //                                 <InputPassword
    //                                     label="Password"
    //                                     placeholder="Password"
    //                                     value={data.password}
    //                                     onChange={(e) =>
    //                                         setData(
    //                                             "password",
    //                                             e.target.value
    //                                         )
    //                                     }
    //                                 />
    //                                 <InputError message={errors.password} />

    //                                 <div className="flex justify-between items-center">
    //                                     <Checkbox />
    //                                     <Link
    //                                         href="/forgot-password"
    //                                         className="font-Manrope font-normal text-small text-dark transition-all duration-200 hover:underline hover:text-sky-600"
    //                                     >
    //                                         Forgot Password?
    //                                     </Link>
    //                                 </div>
    //                                 <button className="black-btn mt-3 text-center rounded-xl px-5 py-2.5 font-Manrope font-semibold text-small">
    //                                     Submit
    //                                 </button>
    //                             </div>
    //                         </form>
    //                         <div>
    //                             <span className="flex items-center gap-2 ">
    //                                 <span className="block h-px bg-gray w-1/2"></span>
    //                                 <span className="font-Manrope font-normal text-small text-light-dark">
    //                                     OR
    //                                 </span>
    //                                 <span className="block h-px bg-gray w-1/2"></span>
    //                             </span>
    //                         </div>

    //                         <div className="flex gap-4.25 items-center justify-center">
    //                             <a
    //                                 href="/login/google"
    //                                 className="w-full  py-2.5 px-4 rounded-xl border border-gray font-Manrope font-semibold text-small  text-dark flex justify-center items-center gap-2.5"
    //                             >
    //                                 <img
    //                                     className=""
    //                                     src={GoogleIcon}
    //                                     alt=""
    //                                 />
    //                                 Continue With Google
    //                             </a>

    //                             {/* this button is for apple login  */}
    //                             {/* <button className=" py-2.5 px-4 rounded-xl border border-gray font-Manrope font-semibold text-small  text-dark flex items-center gap-2.5">
    //                                 <img
    //                                     className=""
    //                                     src={AppleIcon}
    //                                     alt=""
    //                                 />
    //                                 Continue With Apple
    //                             </button> */}
    //                         </div>
    //                         <Link
    //                             href="/register"
    //                             className="text-center font-Manrope font-normal text-small"
    //                         >
    //                             Don’t have an account?
    //                             <Link
    //                                 href="/register"
    //                                 className="font-semibold"
    //                             >
    //                                 &nbsp;Sign Up
    //                             </Link>
    //                         </Link>
    //                     </div>
    //                 </div>
    //             </div>
    //             {/* image contianer  */}
    //             <div className="hidden lg:block">
    //                 <div className="h-[50rem] w-full">
    //                     <img className="h-full w-full" src={Img} alt="" />
    //                 </div>
    //             </div>
    //         </div>
    //     </div>
    // </div>

    <div className="bg-[#FAFAFA] min-h-screen px-6 lg:px-16 xl:px-[4.7rem]">
      <div className="max-w-7xl mx-auto py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* LEFT SIDE */}
          <div className="max-w-[35.625rem] w-full mx-auto lg:mx-0">
            <div className="flex flex-col gap-10">
              <Logo />

              {/* LOGIN CARD */}
              <div className="bg-white rounded-[2rem] p-8 shadow-shadow-one flex flex-col gap-8">
                <Title
                  title="Sign In"
                  content="Welcome back! Please enter your details"
                />

                {/* FORM */}
                <form onSubmit={handleSubmit}>
                  <div className="flex flex-col gap-5">
                    {/* EMAIL */}
                    <div>
                      <InputText
                        type="email"
                        name="email"
                        label="Email Address"
                        placeholder="Email address"
                        value={formData.email}
                        onChange={handleChange}
                      />

                      <InputError message={errors.email?.[0]} />
                    </div>

                    {/* PASSWORD */}
                    <div>
                      <InputPassword
                        name="password"
                        label="Password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                      />

                      <InputError message={errors.password?.[0]} />
                    </div>

                    {/* REMEMBER + FORGOT */}
                    <div className="flex items-center justify-between">
                      <Checkbox
                        name="remember"
                        checked={formData.remember}
                        onChange={handleChange}
                        label="Remember me"
                      />

                      <Link
                        to="/forgot-password"
                        className="text-sm text-dark hover:text-sky-600 hover:underline transition"
                      >
                        Forgot Password?
                      </Link>
                    </div>

                    {/* SUBMIT */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="black-btn mt-2 rounded-xl px-5 py-3 font-semibold text-small disabled:opacity-50"
                    >
                      {loading ? "Signing In..." : "Sign In"}
                    </button>
                  </div>
                </form>

                {/* DIVIDER */}
                <div className="flex items-center gap-3">
                  <span className="h-px bg-gray w-full"></span>

                  <span className="text-sm text-light-dark">OR</span>

                  <span className="h-px bg-gray w-full"></span>
                </div>

                {/* GOOGLE LOGIN */}
                <a
                  href="/login/google"
                  className="w-full py-3 px-4 rounded-xl border border-gray flex justify-center items-center gap-3 font-semibold text-small text-dark hover:bg-gray-50 transition"
                >
                  <img src={GoogleIcon} alt="Google" className="w-5 h-5" />
                  Continue With Google
                </a>

                {/* REGISTER */}
                <div className="text-center text-small">
                  Don’t have an account?
                  <Link
                    to="/register"
                    className="font-semibold ml-1 hover:underline"
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="hidden lg:block">
            <div className="h-[50rem] w-full">
              <img
                src={Img}
                alt="Authentication"
                className="h-full w-full object-cover rounded-[2rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
