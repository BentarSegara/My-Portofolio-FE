import { Link } from "react-router-dom";
import type { Menu } from "../../types/other";


const DesktopMenu = (props: { menus: Array<Menu> }) => {
    const menus = props.menus;
    return (
        <nav className="hidden md:flex space-x-8">
            {

                menus.map((menu, index) => {
                    if (index % 2 !== 0) {
                        return <a key={index} href={menu.path} className="text-sm font-medium hover:text-white transition-colors relative group">
                            {menu.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-400 transition-all group-hover:w-full"></span>
                        </a>
                    }
                    return <Link key={index} to={menu.path} className="text-sm font-medium hover:text-white transition-colors relative group">
                        {menu.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-400 transition-all group-hover:w-full"></span>
                    </Link>
                })
            }
        </nav>
    )
}

export default DesktopMenu;