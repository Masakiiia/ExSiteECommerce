import "/src/components/button/ThemeButton.css"
export default function ThemeButton() {
    // const boutonTheme = document.querySelector("#theme-toggle");
    //
    // boutonTheme.addEventListener("click", function () {
    //     document.documentElement.classList.toggle("dark");
    //
    //     const estSombre = document.documentElement.classList.contains("dark");
    //     boutonTheme.textContent = estSombre ? "☀️ Mode clair" : "🌙 Mode sombre";
    //     boutonTheme.setAttribute("aria-pressed", String(estSombre));
    // });
    return (
        <div className="toggleDarkMode">
            <button id="theme-toggle" type="button" aria-pressed="false">Dark Mode</button>
        </div>
    )
}