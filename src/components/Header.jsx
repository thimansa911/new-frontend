import { FaCartPlus } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { TiThMenu } from "react-icons/ti";
import { useState } from "react";

function Header(){
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false); // start closed

    return(
        <header className="w-full min-h-20 bg-red-400 flex justify-center md:justify-center items-center gap-10 relative px-4">

            {isOpen && 
                <div 
                    className="w-full h-full fixed top-0 left-0 bg-black/70 z-50"
                    onClick={() => setIsOpen(false)}
                >
                    <div 
                        className="fixed w-1/2 h-full top-0 left-0  bg-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-col gap-6 p-6 mt-10">
                            <Link to="/" onClick={()=>setIsOpen(false)}>Home</Link>
                            <Link to="/products" onClick={()=>setIsOpen(false)}>Products</Link>
                            <Link to="/aboutus" onClick={()=>setIsOpen(false)}>About us</Link>
                            <Link to="/reviews" onClick={()=>setIsOpen(false)}>Reviews</Link>
                            <Link to="/contactus" onClick={()=>setIsOpen(false)}>Contact Us</Link>
                        </div>
                    </div>
                </div>
            }

            {/* Menu Icon */}
            <TiThMenu 
                className="absolute top-7 left-5 text-2xl cursor-pointer md:hidden"
                onClick={() => setIsOpen(true)}
            />

            <img 
                src="/src/assets/logo.png" 
                className="absolute md:top-3 md:left-4 w-15 h-15 bg-cover cursor-pointer"
                onClick={()=>{navigate("/")}} 
                alt="logo"
            />

            {/* Desktop Links */}
            <Link to="/" className="hidden md:block font-bold text-xl text-black">Home</Link>
            <Link to="/products" className="hidden md:block font-bold text-xl text-black">Products</Link>
            <Link to="/aboutus" className="hidden md:block font-bold text-xl text-black">About us</Link>
            <Link to="/reviews" className="hidden md:block font-bold text-xl text-black">Reviews</Link>
            <Link to="/contactus" className="hidden md:block font-bold text-xl text-black">Contact Us</Link>

            {/* Cart Icon */}
            <Link to="/cart" className="absolute right-6 md:right-10">
                <FaCartPlus className="text-2xl text-white font-bold" onClick={()=>{
                    const cart = localStorage.getItem("cart")
                }} />
            </Link>

        </header>
    )
}

export default Header;
