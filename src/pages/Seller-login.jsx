import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import LandingOne from '../assets/img/LandingImg/landing/three.png';
import LandingTwo from "../assets/img/LandingImg/landing/four.png";

// ── Reusable small components ──────────────────────────────────────────────────

const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="#131314" />
        <path d="M7 10L9.25 12L13 8" stroke="#131314" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const TextInput = ({ label, placeholder, type = "text", value, onChange }) => (
    <div className="flex flex-col gap-1.5">
        {label && <label className="font-Manrope font-medium text-small text-dark">{label}</label>}
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="w-full border border-grey rounded-xl px-4 py-2.5 font-Manrope font-normal text-small text-dark focus:outline-none focus:border-dark placeholder:text-light-dark"
        />
    </div>
);

const InputPassword = ({ label, placeholder, value, onChange }) => {
    const [show, setShow] = useState(false);
    return (
        <div className="flex flex-col gap-1.5">
            {label && <label className="font-Manrope font-medium text-small text-dark">{label}</label>}
            <div className="relative">
                <input
                    type={show ? "text" : "password"}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className="w-full border border-grey rounded-xl px-4 py-2.5 font-Manrope font-normal text-small text-dark focus:outline-none focus:border-dark placeholder:text-light-dark"
                />
                <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-light-dark text-xs"
                >
                    {show ? "Hide" : "Show"}
                </button>
            </div>
        </div>
    );
};

const InputError = ({ message }) =>
    message ? <p className="font-Manrope font-normal text-error-text text-error-red mt-1">{message}</p> : null;

const Faq = () => {
    const faqs = [
        { q: "How do I create a store?", a: "Sign up, complete your profile, and follow the store setup wizard to get started in minutes." },
        { q: "What payment methods do you support?", a: "We support all major credit cards, PayPal, and various local payment gateways." },
        { q: "How long does it take to get approved?", a: "Store approvals typically take 1-2 business days after submitting your application." },
        { q: "Can I change my plan later?", a: "Yes, you can upgrade or downgrade your plan at any time from your account settings." },
    ];

    const [openIndex, setOpenIndex] = useState(null);

    return (
        <div className="flex flex-col">
            {faqs.map((faq, index) => (
                <div key={index} className={`px-7.5 py-5 ${index < faqs.length - 1 ? "border-b border-light-gray" : ""}`}>
                    <button
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        className="w-full flex justify-between items-center gap-4 text-left"
                    >
                        <p className="font-Manrope font-semibold text-medium text-dark">{faq.q}</p>
                        <span className={`transition-transform duration-300 flex-none ${openIndex === index ? "rotate-180" : ""}`}>
                            <svg width="12" height="8" viewBox="0 0 10 6" fill="none">
                                <path d="M1 1L5 5L9 1" stroke="#121212" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </button>
                    {openIndex === index && (
                        <p className="mt-3 font-Manrope font-normal text-medium text-light-dark">{faq.a}</p>
                    )}
                </div>
            ))}
        </div>
    );
};

// ── Pricing data ───────────────────────────────────────────────────────────────

const plans = [
    { name: "Starter Plan", price: "$19", desc: "Let's get started with the Starter plan!", isPro: false },
    { name: "Growth Plan",  price: "$49", desc: "Let's get started with the Growth plan!",  isPro: false },
    { name: "Pro Plan",     price: "$75", desc: "Let's get started with the Pro plan!",      isPro: true  },
];

const planFeatures = [
    "Create up to 10 products",
    "Basic store customization",
    "Standard support",
    "Access to basic analytics",
    "Secure payment processing",
];

// ── Main component ─────────────────────────────────────────────────────────────

function SellerLogin() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});
    const [processing, setProcessing] = useState(false);

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: "" }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setProcessing(true);
        // TODO: replace with your API call
        try {
            // await api.post("/login", formData);
            // navigate("/seller/dashboard");
            console.log("Login:", formData);
        } catch (err) {
            setErrors(err?.response?.data?.errors ?? {});
        } finally {
            setProcessing(false);
        }
    };

    return (
        <>
            {/* Hero / Login section */}
            <section className="md:h-[810px] relative">
                <div className="h-[732px] bg-[#EFE8E0]">
                    {/* Background image */}
                    <div className="absolute right-0 w-1/2 z-[10]">
                        <div className="hidden md:block relative h-[732px] z-[10]">
                            <div className="h-full w-full bg-login-hero-img bg-no-repeat bg-center bg-cover"></div>
                            <div className="absolute inset-0 bg-gradient-to-l from-[#EEE7DF00] to-[#EEE7DF]"></div>
                        </div>
                    </div>

                    <div className="px-4.25 lg:px-16 xl:px-[4.7rem]">
                        <div className="max-w-7xl w-full mx-auto flex justify-center md:justify-start">
                            <div className="absolute top-[45px] md:top-[75px] z-[20]">
                                <div className="flex flex-col gap-7.5 md:gap-12">
                                    {/* Heading */}
                                    <div className="flex flex-col items-center md:items-start gap-3 md:gap-6">
                                        <h1 className="font-Manrope font-extrabold text-heading-two md:text-main-heading text-dark text-center md:text-left max-w-[339px] md:max-w-[570px]">
                                            Turn Your Passion into Profit
                                        </h1>
                                        <p className="font-Manrope font-normal text-medium md:text-extra-medium text-dark max-w-[339px] md:max-w-[470px] text-center md:text-left">
                                            Join our thriving marketplace and start selling your products to thousands of customers.
                                        </p>
                                    </div>

                                    {/* Login Form */}
                                    <div className="bg-white py-7.5 px-4.25 md:p-7.5 rounded-4xl shadow-seller-form-shadow max-w-[520px] flex flex-col gap-7.5">
                                        <h5 className="font-Manrope font-bold text-xs-heading text-dark">
                                            Log in with password
                                        </h5>
                                        <form onSubmit={handleSubmit}>
                                            <div className="flex flex-col gap-7.5">
                                                <div className="flex flex-col gap-3.75">
                                                    <div>
                                                        <TextInput
                                                            label="Email / Phone Number"
                                                            placeholder="Email / Phone number"
                                                            type="email"
                                                            value={formData.email}
                                                            onChange={(e) => handleChange("email", e.target.value)}
                                                        />
                                                        <InputError message={errors.email} />
                                                    </div>
                                                    <div>
                                                        <InputPassword
                                                            label="Password"
                                                            placeholder="Password"
                                                            value={formData.password}
                                                            onChange={(e) => handleChange("password", e.target.value)}
                                                        />
                                                        <InputError message={errors.password} />
                                                    </div>
                                                    <div className="flex justify-end">
                                                        <Link to="/forgot-password" className="font-Manrope font-semibold text-small text-dark hover:text-red">
                                                            Forgot Password
                                                        </Link>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col gap-3.75">
                                                    <button
                                                        type="submit"
                                                        disabled={processing}
                                                        className="w-full black-btn py-2.5 px-5 rounded-xl font-Manrope font-semibold text-small text-center disabled:opacity-60"
                                                    >
                                                        {processing ? "Logging in..." : "Login"}
                                                    </button>
                                                    <div className="flex justify-center">
                                                        <Link to="/seller/register" className="font-Manrope font-semibold text-small text-dark text-center">
                                                            Create a new account
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Sell / What We Offer */}
            <div className="px-4.25 lg:px-16 xl:px-[4.7rem]">
                <div className="w-full max-w-7xl mx-auto">

                    {/* Why Sell With Us */}
                    <div className="mt-18 md:mt-34 grid grid-cols-1 md:grid-cols-2 gap-4.25 md:gap-7.5">
                        <div className="h-[339px] md:h-[630px] rounded-4xl md:rounded-6.5xl">
                            <img className="w-full h-full rounded-6.5xl object-cover" src={LandingOne} alt="Why sell with us" />
                        </div>
                        <div className="py-7.5 px-4.25 lg:p-15 rounded-4xl md:rounded-6.5xl bg-[#EEF0FF] flex items-center">
                            <div className="flex flex-col gap-6">
                                <h3 className="font-Manrope font-extrabold text-2.5xl lg:text-heading-four text-dark">Why Sell With Us?</h3>
                                <div className="flex flex-col gap-4.25">
                                    {[
                                        { title: "Easy Store Setup:", desc: "Launch your online store in minutes with our user-friendly tools." },
                                        { title: "Flexible Selling Options:", desc: "Whether you want to sell products as a one-time purchase or offer subscription services, we've got you covered." },
                                        { title: "Comprehensive Analytics:", desc: "Gain insights into your store's performance with our detailed analytics." },
                                    ].map((item) => (
                                        <div key={item.title} className="flex gap-4">
                                            <div className="h-[30px] flex items-center flex-none"><CheckIcon /></div>
                                            <div className="max-w-[474px]">
                                                <span className="font-Manrope font-semibold text-medium lg:text-extra-medium text-dark">{item.title}&nbsp;</span>
                                                <span className="font-Manrope font-normal text-medium lg:text-extra-medium text-light-dark">{item.desc}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* What We Offer */}
                    <div className="mt-18 md:mt-34 grid grid-cols-1 md:grid-cols-2 gap-4.25 md:gap-7.5">
                        <div className="order-2 md:order-1 py-7.5 px-4.25 lg:p-15 rounded-4xl md:rounded-6.5xl bg-[#FFEEE5] flex items-center">
                            <div className="flex flex-col gap-6">
                                <h3 className="font-Manrope font-extrabold text-2.5xl lg:text-heading-four text-dark">What We Offer</h3>
                                <div className="flex flex-col gap-6">
                                    {[
                                        {
                                            title: "Secure Payment:",
                                            desc: "Accept payments securely through multiple gateways.",
                                            icon: <path d="M16.4237 9.44809V7.30109C16.4237 4.78809 14.3857 2.75004 11.8727 2.75004C9.35973 2.73909 7.31373 4.76709 7.30273 7.28109V7.30109V9.44809" stroke="#121212" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />,
                                        },
                                        {
                                            title: "Analytics & Insights:",
                                            desc: "Gain valuable insights with detailed reports on sales.",
                                            icon: <path d="M8 10.0898V16.0173M12.0317 7.25391V16.0172M15.9979 13.2222V16.0169" stroke="#121212" strokeWidth="1.44" strokeLinecap="round" strokeLinejoin="round" />,
                                        },
                                        {
                                            title: "24/7 Support:",
                                            desc: "Our dedicated support team is here to help you every step of the way.",
                                            icon: <path d="M19.3518 12.2042V10.3527C19.3518 6.2925 16.0603 3 11.9991 3C7.93801 3 4.64648 6.2925 4.64648 10.3527V12.2042" stroke="#121212" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />,
                                        },
                                    ].map((item) => (
                                        <div key={item.title} className="flex gap-4 items-center">
                                            <div className="flex-none h-[48px] w-[48px] bg-white rounded-full shadow-shadow-four flex items-center justify-center">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">{item.icon}</svg>
                                            </div>
                                            <div className="max-w-[474px]">
                                                <span className="font-Manrope font-semibold text-medium lg:text-extra-medium text-dark">{item.title}&nbsp;</span>
                                                <span className="font-Manrope font-normal text-medium lg:text-extra-medium text-light-dark">{item.desc}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="order-1 md:order-2 h-[339px] md:h-[630px] rounded-4xl md:rounded-6.5xl">
                            <img className="w-full h-full rounded-6.5xl object-cover" src={LandingTwo} alt="What we offer" />
                        </div>
                    </div>

                    {/* How It Works */}
                    <div className="mt-18 md:mt-34 flex flex-col gap-17.5">
                        <div className="flex flex-col items-center gap-4.25">
                            <h4 className="font-Manrope font-extrabold text-heading-four text-dark text-center">How It Works</h4>
                            <p className="font-Manrope font-normal text-extra-medium text-center text-light-dark max-w-[520px]">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.25 md:gap-7.5">
                            {[
                                { step: "1", title: "Create Your Store", desc: "Sign up and set up your account then customize your storefront." },
                                { step: "2", title: "List Your Products", desc: "Upload product images, descriptions, and set your prices." },
                                { step: "3", title: "Start Selling", desc: "After uploading the products you can start reaching customers." },
                            ].map((item) => (
                                <div key={item.step} className="py-7.5 md:py-11.5 px-4.25 md:px-7.5 rounded-5xl bg-white border border-grey flex flex-col gap-7.5">
                                    <div className="h-[60px] w-[60px] rounded-full bg-[#EEF0FF] font-Manrope font-bold text-large text-dark flex items-center justify-center">
                                        {item.step}
                                    </div>
                                    <div className="flex flex-col gap-4.25">
                                        <h6 className="font-Manrope font-semibold text-large md:text-xl text-dark">{item.title}</h6>
                                        <p className="font-Manrope font-normal text-medium text-light-dark md:max-w-[350px]">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Pricing */}
            <div className="bg-[#EEF9F8] px-4.25 lg:px-16 xl:px-[4.7rem]">
                <div className="max-w-7xl w-full mx-auto">
                    <div className="mt-18 md:mt-34 py-25 flex flex-col gap-7.5 md:gap-17.5">
                        <div className="flex flex-col gap-3 lg:flex-row md:gap-0 justify-between items-center">
                            <h4 className="font-Manrope font-extrabold text-heading-four text-dark lg:max-w-[387px] text-center md:text-left">
                                Transparent and simple pricing
                            </h4>
                            <p className="font-Manrope font-normal text-extra-medium text-light-dark text-center md:text-left lg:max-w-[520px]">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.25 md:gap-7.5">
                            {plans.map((plan) => (
                                <div key={plan.name} className="bg-white py-7.5 px-4.25 md:p-7.5 rounded-4xl flex flex-col gap-7.5">
                                    <div className="flex flex-col gap-7.5">
                                        <div className="flex flex-col gap-1.5">
                                            <h6 className="font-Manrope font-bold text-extra-medium text-dark">{plan.name}</h6>
                                            <p className="font-Manrope font-normal text-medium text-light-dark">{plan.desc}</p>
                                        </div>
                                        <div className="flex gap-1.5 items-center">
                                            <h5 className="font-Manrope font-bold text-5xl text-dark">{plan.price}</h5>
                                            <p className="font-Manrope font-normal text-medium text-[#595959]">/month</p>
                                        </div>
                                    </div>
                                    <button className={`rounded-full w-full py-3.75 px-11.5 font-Manrope font-semibold text-extra-medium text-center ${plan.isPro ? "black-btn" : "border border-grey bg-[#fafafa] text-dark"}`}>
                                        Get Started
                                    </button>
                                    <div className="flex flex-col gap-3.5">
                                        {planFeatures.map((feature) => (
                                            <div key={feature} className="flex gap-2.5 items-center">
                                                <CheckIcon />
                                                <p className="font-Manrope font-normal text-medium text-[#595959]">{feature}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQ */}
            <div className="px-4.25 lg:px-16 xl:px-[4.7rem]">
                <div className="max-w-7xl w-full mx-auto">
                    <div className="mt-18 md:mt-34 flex flex-col items-center gap-7.5 md:gap-17.5">
                        <div className="flex flex-col items-center gap-3 md:gap-4.25">
                            <h4 className="font-Manrope font-extrabold text-dark text-2.25xl lg:text-heading-four text-center">FAQ's</h4>
                            <p className="font-Manrope font-normal text-medium lg:text-extra-medium text-center text-light-dark max-w-[520px]">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
                            </p>
                        </div>
                        <div className="border border-light-gray rounded-6.5xl lg:max-w-[910px] w-full">
                            <Faq />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default SellerLogin;