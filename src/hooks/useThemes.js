import {useState, useEffect} from "react";

export default function useThemes() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") === "dark" ? "dark" : "light";
    });

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("theme", theme);
    }, [theme]);

    function changerTheme() {
        setTheme((ancien) => ancien === "dark" ? "light" : "dark");
    }

    return {theme, changerTheme};
}