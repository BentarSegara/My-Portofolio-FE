import type { Menu } from "../../types/other";
import { useState } from "react";
import DesktopMenu from "../fragments/header-menu";
import MobileMenu from "../fragments/header-menu-mobile";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menus: Array<Menu> = [
        { name: "Home", path: '/' },
        { name: "About Me", path: '/#about' },
        { name: "Projects", path: '/project/1' },
        { name: "Contact", path: '#contact' },
    ]
    return (
        <header className="fixed top-0 w-full z-50 glass-nav transition-all duration-300">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div className="text-xl font-bold tracking-wider text-white cursor-pointer hover:text-slate-300 transition-colors">
                    PORTFOLIO<span className="text-slate-500">.</span>
                </div>

                <DesktopMenu menus={menus} />
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} id="mobile-menu-btn" className="md:hidden text-slate-300 hover:text-white focus:outline-none">
                    <i className="fa-solid fa-bars text-xl"></i>
                </button>
            </div>

            {
                isMenuOpen && (
                    <MobileMenu menus={menus} />
                )
            }
        </header>
    )
}

export default Header;