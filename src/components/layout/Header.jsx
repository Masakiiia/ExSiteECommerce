import "/src/components/layout/Header.css"
import ThemeButton from "../button/ThemeButton.jsx";
import SearchBar from "../searchBar/SearchBar.jsx";
import NavBar from "./NavBar.jsx";
import {NavLink} from "react-router";
export default function Header({search, setSearch}) {
    return (
        <header>
            <div className="header-container">
                <h1>Cdiscount</h1>
                <SearchBar search={search} setSearch={setSearch}/>
                <div>
                    <ThemeButton />
                </div>
            </div>
            <NavBar />
        </header>
    )
}