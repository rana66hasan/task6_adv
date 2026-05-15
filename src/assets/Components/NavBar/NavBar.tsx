import { useState } from "react"
import { Link } from "react-router-dom"

interface Navprops {
    onThemeChange: (mode: "light" | "dark") => void
}
function NavBar({ onThemeChange }: Navprops) {
    const [isDark, setIsDark] = useState(false)
    const [isShow, setIsShow] = useState(false)

    return (
        <div className={`font-fontFamily w-full dark:bg-[#090D1F] dark:text-white ${isDark ? "dark" : ""}`}>
            <div className=" hidden sm:flex  justify-between ">
                <h3 className="text-[20px] font-[600]">Your Name</h3>
                <div className="flex gap-[14px]">
                    <ul className="text-[20px] font-[400] flex gap-[14px]">
                        <li ><Link to="/">Blog</Link></li>
                        <li>Projects</li>
                        <li>About</li>
                        <li> <Link to="/newLatter">Newsletter</Link></li>
                    </ul>
                    <div onClick={() => setIsDark(!isDark)} className={`${isDark ? "bg-white" : "bg-[#090D1F]"}  ${isDark ? onThemeChange("dark") : onThemeChange("light")} rounded-[29px] hidden lg:flex gap-[16px] w-[96px] h-[40px] justify-center items-center`}>
                        {!isDark && <img src="/assets/imges/sun1.png" alt="img1" className={"w-[24px] h-[24px]"} />}
                        {!isDark && <img src="/assets/imges/moon1.png" alt="img2" className="w-[24px] h-[24px]" />}
                        {isDark && <img src="/assets/imges/sun2.png" alt="img1" className="w-[24px] h-[24px]  rounded-[12px]" />}
                        {isDark && <img src="/assets/imges/moon2.png" alt="img2" className="w-[24px] h-[24px]" />}
                    </div>
                    <div onClick={() => setIsDark(!isDark)} className="bg-white flex lg:hidden rounded-[29px] flex gap-[16px] w-[96px] h-[40px] justify-center items-center">
                        {!isDark && <img src="/assets/imges/sun2.png" alt="img1" className="w-[24px] h-[24px] bg-black rounded-[12px]" />}
                        {!isDark && <img src="/assets/imges/moon2.png" alt="img2" className="w-[24px] h-[24px]" />}
                        {isDark && <img src="/assets/imges/sun2.png" alt="img1" className="w-[24px] h-[24px] bg-black rounded-[12px]" />}
                        {isDark && <img src="/assets/imges/moon2.png" alt="img2" className="w-[24px] h-[24px]" />}
                    </div>
                </div>
            </div>
            <div className={` flex sm:hidden  items-center w-full justify-between ${isShow ? "h-[500px] flex-col" : " "}`}>
                <div className={` flex items-center w-full justify-between  ${isShow ? "hidden " : " "}`}>
                    <h3 className="text-[20px] font-[600]">Your Name</h3>
                    {!isDark && <img src="/assets/imges/smallmenu1.png" alt="img3" onClick={() => setIsShow(!isShow)} />}
                    {isDark && <img src="/assets/imges/smallmenu2.png" alt="img3" onClick={() => setIsShow(!isShow)} />}
                </div>
                <div className={` flex items-center w-full justify-between flex-col h-full ${isShow ? "" : "hidden"}`}>
                    <h3 className="text-[20px] font-[600]">Your Name</h3>
                    <div className="flex flex-col gap-[10px] items-center flex flex-col text-center">
                        <ul className="text-[20px] font-[400] flex flex-col gap-[10px]">
                            <li>Blog</li>
                            <li>Projects</li>
                            <li>About</li>
                            <li>Newsletter</li>
                        </ul>
                        <div onClick={() => setIsDark(!isDark)} className={`${isDark ? "bg-white" : "bg-[#090D1F]"} flex lg:hidden rounded-[29px] flex gap-[16px] w-[96px] h-[40px] justify-center items-center`}>
                            {!isDark && <img src="/assets/imges/sun1.png" alt="img1" className={"w-[24px] h-[24px]"} />}
                            {!isDark && <img src="/assets/imges/moon1.png" alt="img2" className="w-[24px] h-[24px]" />}
                            {isDark && <img src="/assets/imges/sun2.png" alt="img1" className="w-[24px] h-[24px] bg-black rounded-[12px]" />}
                            {isDark && <img src="/assets/imges/moon2.png" alt="img2" className="w-[24px] h-[24px]" />}
                        </div>
                    </div>
                    {!isDark && <img src="/assets/imges/dele1.png" alt="img3" className="w-[32px] h-[32px]" onClick={() => setIsShow(!isShow)} />}
                    {isDark && <img src="/assets/imges/dele2.png" alt="img3" className="w-[32px] h-[32px]" onClick={() => setIsShow(!isShow)} />}
                </div>
            </div>
        </div>
    )
}

export default NavBar
