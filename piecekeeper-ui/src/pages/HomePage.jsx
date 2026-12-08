
import MenuButton from "../components/MenuButton.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import Footer from "../components/Footer.jsx";

function HomePage() {
    return (
        <>
            <Breadcrumb items={[
                {label: "Hem", path:"/"}
            ]} />
            <h1>Välkommen till PieceKeeper</h1>
            <div class={"container"}>
                <div class={"menu-button-grid"}>
                    <MenuButton text={"Plocka varor"} path={"/inventory"}/>
                    <MenuButton text={"Produktionsordrar"} path={"/inventory"}/>
                    <MenuButton text={"Status"} path={"/inventory"}/>
                    <MenuButton text={"Inventering"} path={"/inventory"}/>
                    <MenuButton text={"Beställ"} path={"/inventory"}/>
                    <MenuButton text={"Inleverans"} path={"/inventory"}/>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default HomePage;