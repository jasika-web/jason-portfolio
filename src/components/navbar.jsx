import { useState, useEffect } from "react"
import logoImage from "/assets/logo-jasonguitar.png"

const Navbar = () => {
    const [active, setActive] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 150) {
                setActive(true);
            } else {
                setActive(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
  
    return (
    // Pembungkus utama dibiarkan w-full murni agar menu melayang tetap bisa ditaruh di tengah layar
    <div className="navbar py-7 w-full">
        
        {/* KODE BARU: Memastikan pembungkus menggunakan md:flex-row agar sejajar rapi di layar tanggung */}
        <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
            
            {/* Logo dibuat flex-shrink-0 agar tidak memakan ruang menu */}
            <div className="logo shrink-0 text-center md:text-left">
                <a href="#about">
                    <img 
                        src={logoImage} 
                        alt="JasonGuitar Logo" 
                        className="h-26 md:h-20 w-auto object-contain"
                    />
                </a>
            </div>
            
            {/* TWEAK DI SINI: Kombinasi gap dan ukuran teks yang jauh lebih dinamis dan pas */}
            <ul className={`menu flex items-center flex-nowrap whitespace-nowrap gap-3 sm:gap-4 md:gap-5 lg:gap-8 md:static fixed left-1/2 
                -translate-x-1/2 md:translate-x-0 md:opacity-100 bg-white/30 backdrop-blur-md p-3 sm:p-4 
                rounded-br-2xl rounded-bl-2xl md:bg-transparent transition-all md:transition-none z-40
                ${
                    active ? "top-0 opacity-100" : "-top-10 opacity-0"
                }`}>
                <li>
                    <a href="#home" className="text-xs sm:text-sm lg:text-base font-medium text-white transition-colors hover:text-gray-300">Home</a>
                </li>
                <li> 
                    <a href="#about" className="text-xs sm:text-sm lg:text-base font-medium text-white transition-colors hover:text-gray-300">About</a>
                </li>
                <li>
                    <a href="#project" className="text-xs sm:text-sm lg:text-base font-medium text-white transition-colors hover:text-gray-300">Project</a>
                </li>
                <li>
                    <a href="#shop" className="text-xs sm:text-sm lg:text-base font-medium text-white transition-colors hover:text-gray-300">Shop</a>
                </li>
                <li>
                    <a href="#work" className="text-xs sm:text-sm lg:text-base font-medium text-white transition-colors hover:text-gray-300">Work</a>
                </li>
                <li>
                    <a href="#live" className="text-xs sm:text-sm lg:text-base font-medium text-white transition-colors hover:text-gray-300">Live</a>
                </li>
                <li>
                    <a href="#contact" className="text-xs sm:text-sm lg:text-base font-medium text-white transition-colors hover:text-gray-300">Contact</a>
                </li>
            </ul>

        </div> {/* Akhir dari pembungkus baru */}
    </div>
  )
}

export default Navbar