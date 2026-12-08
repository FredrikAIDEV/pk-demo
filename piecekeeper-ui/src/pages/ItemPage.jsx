import { useParams } from "react-router-dom";
import ConfirmOption from "../components/confirmOption.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import Footer from "../components/Footer.jsx";

function ItemPage(){
    const { itemName } = useParams();

    return(
        <>
            <Breadcrumb items={[
                {label: "Hem", path:"/"},
                {label: "Plocka varor", path: "/inventory"},
                {label: itemName, path: `/ItemPage/${itemName}`}
            ]} />
            <h1>{itemName}</h1>
            <div className="dropdownMenu">
                <label>Storlek</label>
                <select className="dropdown-button">
                    <option>Liten</option>
                    <option>Medium</option>
                    <option>Stor</option>
                </select>

                <label>Kvantitet</label>
                <select className="dropdown-button">
                    <option>25</option>
                    <option>50</option>
                    <option>100</option>
                </select>

                <label>Antal</label>
                <input type={"number"} className="input-number"></input>
            </div>

            <ConfirmOption></ConfirmOption>
            <Footer />
        </>

    );


}

export default ItemPage;