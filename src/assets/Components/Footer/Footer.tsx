export interface typeFooter {
  theme: "dark" | "light"
}

function Footer({ theme }: typeFooter) {
  return (
    <div className={`${theme == "dark" ? "dark" : "light"} flex gap-[14px] text-[20px] font-[400] sm:flex-row flex-col-reverse w-full text-center dark:text-white`}>
      <p className="dark:text-white">© 2023</p>
      <ul className="flex gap-[14px] sm:flex-row flex-col">
        <li>Twitter</li>
        <li>LinkedIn</li>
        <li>Email</li>
        <li>RSS feed</li>
        <li>Add to Feedly</li>
      </ul>
    </div>
  )
}

export default Footer
