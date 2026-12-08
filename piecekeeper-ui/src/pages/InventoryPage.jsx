import MenuButton from "../components/MenuButton.jsx";
import SearchBar from "../components/searchBar.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import Footer from "../components/Footer.jsx";


function InventoryPage() {
    return (
        <>
            <Breadcrumb items={[
                {label: "Hem", path:"/"},
                {label: "Plocka varor", path: "/inventory"}
            ]} />
            <h1>Plocka varor</h1>
            <div className="container">
                <SearchBar></SearchBar>
                <div className="submenu-button-grid">
                    <MenuButton path={"/ItemPage/Skruv"} text={"Skruv"}></MenuButton>
                    <MenuButton path={"/ItemPage/Hjul"} text={"Hjul"}></MenuButton>
                    <MenuButton path={"/ItemPage/Spik"} text={"Spik"}></MenuButton>
                    <MenuButton path={"/ItemPage/Beslag"} text={"Beslag"}></MenuButton>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default InventoryPage;