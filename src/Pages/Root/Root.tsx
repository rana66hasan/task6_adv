import { Outlet } from "react-router-dom"
import Footer from "../../assets/Components/Footer/Footer"
import NavBar from "../../assets/Components/NavBar/NavBar"
import { useState } from "react"



function Root() {
    const [light, setLight] = useState<"dark" | "light">("light")
    function handChangeTheme(islight: "light" | "dark"): void {
        setLight(islight)
    }
    return (
        <div className={`flex flex-col gap-[50px] dark:bg-[#090D1F]   ${light == "dark" ? "dark" : "light"}`}>
            <NavBar onThemeChange={handChangeTheme} />
            <main className="" >
                <Outlet context={{ theme: light }} />
            </main>
            <Footer theme={light} />
        </div>
    )
}

export default Root
