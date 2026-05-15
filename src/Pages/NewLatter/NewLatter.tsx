import NewSubLatter from "../../assets/Components/NewSubLatter/NewSubLatter"
import { useSelector } from "react-redux"
import type { RootState } from "../../redux/Store/store"
import type { BlogPost } from "../../Data/blogData"
import { useNavigate, useOutletContext } from "react-router-dom"
import type { typeFooter } from "../../assets/Components/Footer/Footer"

function NewLatter() {
    const { posts } = useSelector((state: RootState) => state.blog)
    const navigate = useNavigate()
    const { theme } = useOutletContext<typeFooter>()
    return (
        <div className="flex flex-col gap-[64px] items-center">
            <NewSubLatter />
            <div className="flex flex-col gap-[64px]">
                <h2 className="font-[600] text-[24px] text-[#1A1A1A] dark:text-white">All blog posts</h2>
                <div className="flex flex-wrap justify-around gap-[48px]  max-xl:gap-[24px]">
                    {posts.slice(0, 3).map((post: BlogPost) => (
                        <div key={post.id} className="w-[384px] h-[444px] max-xl:w-[377px] flex flex-col justify-between max-md:h-[412px] max-md:w-[300px]">
                            <img src={post.imageBase} alt={post.title} className="" />
                            <p className="text-[#6941C6]">{post.name} {post.date}</p>
                            <div className="flex justify-between">
                                <h3 className="font-[600] text-[24px] dark:text-white">{post.title}</h3>
                                <button onClick={() => navigate(`/aboutBlog/${post.id}`)}><img src={`${(theme == "dark") ? "/assets/imges/arrowWhiteUp.png" : "/assets/imges/arrow-up-right.png"}`} alt="arrow" /></button>
                            </div>
                            <p className="text-[#667085] font-[400] text-[16px] dark:text-white">{post.subContent}</p>
                            <div className="flex gap-[8px]">
                                {
                                    post.category.map((cat: string) => (
                                        <div className="text-[#6941C6] rounded-2xl bg-[#F9F5FF] w-fit h-[24px] text-center dark:bg-white ">{cat}</div>
                                    ))
                                }
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default NewLatter





