import { Link } from "react-router-dom"

function MenuButton({ text, path }){
    return (
        <Link to={path}>
            <button className="menu-button">
                {text}
            </button>
        </Link>
    );
}

export default MenuButton;