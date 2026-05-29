import { useNavigate } from "react-router-dom";

const PlusIcon = ({ width = 3, height = 3 }) => (
    <svg width={width * 4} height={height * 4} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 1V11M1 6H11" stroke="#121212" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const MinusIcon = ({ width = 3, height = 3 }) => (
    <svg width={width * 4} height={height * 4} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 6H11" stroke="#121212" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

function Carts({ setIsCartOpen, items, setItems }) {
    const navigate = useNavigate();

    const handleQuantity = (type, productId) => {
        setItems((prevItems) =>
            prevItems.map((product) => {
                if (product.id === productId) {
                    if (type === "increase") {
                        const updated = { ...product, quantity: product.quantity + 1 };
                        localStorage.setItem("carts", JSON.stringify(
                            prevItems.map(p => p.id === productId ? updated : p)
                        ));
                        return updated;
                    } else if (type === "decrease" && product.quantity > 1) {
                        const updated = { ...product, quantity: product.quantity - 1 };
                        localStorage.setItem("carts", JSON.stringify(
                            prevItems.map(p => p.id === productId ? updated : p)
                        ));
                        return updated;
                    }
                }
                return product;
            })
        );
    };

    const handleDelete = (productId) => {
        if (confirm("Are you sure to remove this product from cart?")) {
            const updated = items.filter((item) => item.id !== productId);
            setItems(updated);
            localStorage.setItem("carts", JSON.stringify(updated));
        }
    };

    const handleCheckout = () => {
        setIsCartOpen(false);
        navigate("/checkout");
    };

    const total = items.reduce(
        (sum, item) => sum + Number(item?.price) * Number(item?.quantity),
        0
    );

    return (
        <div className="h-screen flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center px-7.5 pt-7.5 pb-5 bg-white">
                <h5 className="font-Manrope font-bold text-large text-dark">
                    My Cart <span>({items.length})</span>
                </h5>
                <span onClick={() => setIsCartOpen(false)} className="cursor-pointer">
                    <svg className="h-4 w-4" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 11L1 1M11 1L1 11" stroke="#121212" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                </span>
            </div>

            <div className="h-px bg-grey mx-7.5 mb-5"></div>

            {/* Cart Items */}
            <div className={`flex-1 px-7.5 ${items.length > 0 ? "mb-[216px]" : ""} overflow-auto`}>
                {items.length > 0 ? (
                    items.map((item, index) => (
                        <div key={item?.id} className="flex flex-col gap-5">
                            <div className="flex gap-3.75 items-center">
                                <img
                                    className="h-[110px] w-[110px] rounded-[5px]"
                                    src={item?.thumbnail}
                                    alt={item?.name}
                                />
                                <div className="flex flex-col gap-3.75 flex-auto">
                                    <div className="flex flex-col gap-[5px]">
                                        <div className="flex justify-between">
                                            <p className="font-Manrope font-bold text-small text-dark">
                                                {item?.name}
                                            </p>
                                            <p className="font-Manrope font-normal text-small text-light-dark">
                                                Qty: <span>{item?.quantity}</span>
                                            </p>
                                        </div>
                                        <p className="font-Fraunces font-normal text-small text-dark">
                                            ${item?.price}
                                        </p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        {/* Quantity Controls */}
                                        <div className="flex gap-6 border border-grey rounded-[5px]">
                                            <div
                                                onClick={() => handleQuantity("decrease", item?.id)}
                                                className="py-1 px-3 cursor-pointer flex items-center justify-center"
                                            >
                                                <MinusIcon width={3} height={3} />
                                            </div>
                                            <div className="py-1 px-3">{item?.quantity}</div>
                                            <div
                                                onClick={() => handleQuantity("increase", item?.id)}
                                                className="py-1 px-3 cursor-pointer flex items-center justify-center"
                                            >
                                                <PlusIcon width={3} height={3} />
                                            </div>
                                        </div>
                                        <div
                                            onClick={() => handleDelete(item?.id)}
                                            className="font-Manrope font-normal text-small text-light-dark underline cursor-pointer hover:text-red"
                                        >
                                            Remove
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className={`h-px bg-grey ${index < items.length - 1 ? "mb-5" : ""}`}></div>
                        </div>
                    ))
                ) : (
                    <p className="font-Manrope font-bold text-small text-dark">
                        You have no items in your cart.
                    </p>
                )}
            </div>

            {/* Checkout Footer */}
            {items.length > 0 && (
                <div className="fixed bottom-0 left-0 right-0 bg-[#fafafa] p-7.5">
                    <div className="flex flex-col gap-5">
                        <div className="flex flex-col gap-2.5">
                            <div className="flex justify-between items-center">
                                <p className="font-Manrope font-bold text-small text-dark">Subtotal</p>
                                <p className="font-Manrope font-normal text-small text-light-dark">${total}</p>
                            </div>
                            <div className="flex justify-between items-center">
                                <p className="font-Manrope font-bold text-small text-dark">Estimated Shipping</p>
                                <p className="font-Manrope font-normal text-small text-light-dark">FREE</p>
                            </div>
                            <div className="flex justify-between items-center">
                                <p className="font-Manrope font-bold text-small text-dark">Total</p>
                                <p className="font-Manrope font-normal text-small text-light-dark">${total}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleCheckout}
                            className="black-btn py-2 px-6 rounded-xl flex items-center justify-center gap-[5px]"
                        >
                            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M18.0227 7.39601V8.92935C19.7451 9.46696 21 11.0261 21 12.8884V17.8253C21 20.1308 19.0886 22 16.7322 22H8.2688C5.91136 22 4 20.1308 4 17.8253V12.8884C4 11.0261 5.25595 9.46696 6.97729 8.92935V7.39601C6.98745 4.41479 9.45667 2 12.4848 2C15.5535 2 18.0227 4.41479 18.0227 7.39601ZM12.5051 3.73904C14.5678 3.73904 16.2445 5.37871 16.2445 7.39601V8.7137H8.75553V7.37613C8.76569 5.36878 10.4423 3.73904 12.5051 3.73904ZM13.3891 16.4549C13.3891 16.9419 12.9928 17.3294 12.4949 17.3294C12.0072 17.3294 11.6109 16.9419 11.6109 16.4549V14.2488C11.6109 13.7718 12.0072 13.3843 12.4949 13.3843C12.9928 13.3843 13.3891 13.7718 13.3891 14.2488V16.4549Z" fill="white" />
                            </svg>
                            <span>Secure Checkout</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Carts;