import "/src/components/button/ThemeButton.css"
import useThemes from "../../hooks/useThemes.js";
export default function ThemeButton() {
    const {theme, changerTheme} = useThemes();
    return (
        <button type="button"
                aria-pressed={theme === "dark"}
                aria-label={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
                onClick={changerTheme}>
            {theme === "dark" ? "☀" : "☾"}
        </button>
    );
}