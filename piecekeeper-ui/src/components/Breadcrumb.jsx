import { Link } from "react-router-dom";

function Breadcrumb({ items }){

    return(
        <div className="breadcrumb">
            {items.map((item, index) => (
                <span key={index}>
                    {index > 0 && " > "}

                    <Link to={item.path}>
                        {item.label}
                    </Link>
                </span>
            ))}
        </div>

    );
}

export default Breadcrumb;