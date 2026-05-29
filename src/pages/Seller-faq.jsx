
import FaqCom from "../Components/Faq";
function Faq() {
    return (
        <>
            <section className="w-full bg-[#FAFAFA]">
                <div className="flex justify-center">
                    <h1 className="my-11.5 md:my-[100px] font-Manrope font-extrabold text-heading-two md:text-main-heading text-dark text-center">
                        FAQ's
                    </h1>
                </div>
            </section>
            <div className="px-4.25 lg:px-16 xl:px-[4.7rem]">
                <div className="max-w-[740px] w-full mx-auto">
                    <div className="mt-11.5 md:mt-15 flex flex-col gap-7.5 md:gap-[60px]">
                        <FaqCom />
                    </div>
                </div>
            </div>
        </>
    );
}
export default Faq;
