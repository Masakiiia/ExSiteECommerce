import HomePage from './pages/HomePage'
import "./index.css"
import {useState} from "react";
import {Route, Routes} from "react-router";
import Header from "./components/layout/Header.jsx";
import AnimationPage from "./pages/AnimationPage.jsx";
import SelectionPage from "./pages/SelectionPage.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const [searchText, setSearchText] = useState('')
  return (
      <>
        <Header search={searchText} setSearch={setSearchText} />
        <Routes>
          <Route path="/" element={<HomePage search={searchText} setSearch={setSearchText}/>} />
          <Route path="/catalogue" element={<AnimationPage />} />
          <Route path="/selection" element={<SelectionPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </>
  )
}