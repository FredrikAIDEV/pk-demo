import { Routes, Route } from "react-router-dom";
import './App.css'
import HomePage from "./pages/HomePage"
import InventoryPage from "./pages/InventoryPage.jsx"
import ItemPage from "./pages/ItemPage.jsx";

function App() {
  return (

      <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/itemPage/:itemName" element={<ItemPage />} />
      </Routes>


);
}

export default App

