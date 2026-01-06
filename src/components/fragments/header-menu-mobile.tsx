import { Link } from "react-router-dom";
import type { Menu } from "../../types/other";


const MobileMenu = (props: { menus: Array<Menu> }) => {
    const menus = props.menus;
    return (
    <div id="mobile-menu" className="md:hidden bg-slate-900 border-t border-slate-800 absolute w-full shadow-xl">
        <div className="flex flex-col p-4 space-y-4 text-center">
            {
                menus.map((menu, index) => {
                    if (index === menus.length - 1) return <a key={index} href={menu.path} className="block hover:text-white transition-colors py-2">{menu.name}</a>
                    return <Link key={index} to={menu.path} className="block hover:text-white transition-colors py-2">{menu.name}</Link>
                })
                
            }
        </div>
    </div>
)
}

export default MobileMenu;