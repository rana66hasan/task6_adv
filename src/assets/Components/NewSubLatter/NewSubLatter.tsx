function NewSubLatter() {
    return (
        <div className="flex flex-col text-center items-center gap-[40px] w-[768px] max-xl:w-full">
            <h4 className="text-[16px] font-[600] text-[#7F56D9]">Newlatters</h4>
            <h2 className="text-[48px] font-[600] text-[#1A1A1A] dark:text-white">Stories and interviews</h2>
            <p className="text-[#667085] text-[20px] font-[400] dark:text-white">Subscribe to learn about new product features, the latest in technology, solutions, and updates.</p>
            <div className="flex flex-wrap flex-col w-fit gap-[8px]  ">
                <form className="flex flex-wrap w-fit gap-[16px] max-md:flex-col ">
                    <input type="email" placeholder="Enter your email" className="w-[360px] h-[48px]  border-1 rounded border-[#D0D5DD] max-md:w-[326px] dark:text-white " />
                    <input type="submit" value="Subscribe" className="w-[118px] h-[48px] text-center text-white bg-[#7F56D9]" />
                </form>
                <p className="text-[#667085] text-[20px] font-[400] dark:text-white">We care about your data in our <span className="border-b-1 border-[#667085]">privacy policy</span></p>
            </div>
        </div>
    )
}

export default NewSubLatter
