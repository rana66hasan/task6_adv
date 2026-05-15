interface typeTitle {
    theme: "dark" | "light"
}

function TitleHome({theme}: typeTitle) {
    return (
        <div className={`${theme == "dark" ? "dark" : "light"}`}>
            <div className="border-y-1 border-[#000000] text-[72px] xl:text-[243.8px] md:text-[160.8px] text-center dark:text-white dark:border-white">THE BLOG</div>
        </div>
    )
}

export default TitleHome
