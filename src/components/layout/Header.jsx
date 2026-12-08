import "/src/components/layout/Header.css"
import ThemeButton from "../button/ThemeButton.jsx";
import SearchBar from "../searchBar/SearchBar.jsx";
import NavBar from "./NavBar.jsx";
export default function Header(){
    return (
        <header>
            <div className="header-container">
                <h1>Cdiscount</h1>
                <SearchBar />
                <ThemeButton />
            </div>
            <NavBar />
        </header>
    )
}