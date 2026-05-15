import { useSelector, useDispatch } from "react-redux"
import type { AppDispatch, RootState } from "../../redux/Store/store"
import type { BlogPost } from "../../Data/blogData"
import { setPage } from "../../redux/Slice/slice"
import TitleHome from "../../assets/Components/TitleHome/TitleHome"
import { useNavigate, useOutletContext } from "react-router-dom"
import type { typeFooter } from "../../assets/Components/Footer/Footer"


function Blog() {
    const dispatch = useDispatch<AppDispatch>()
    const { posts, currentPage, numPostsPage } = useSelector(
        (state: RootState) => state.blog
    )
    const indexLastPost = currentPage * numPostsPage
    const indexFirstPost = indexLastPost - numPostsPage
    const currentPosts = posts.slice(indexFirstPost, indexLastPost)
    const { theme } = useOutletContext<typeFooter>()
    const navigate = useNavigate()

    return (
        <div className={`${(theme == "dark") ? "dark" : "light"}  `}>
            <TitleHome theme={theme} />
            <div className="flex flex-col gap-[64px]">
                <h2 className="font-[600] text-[24px] text-[#1A1A1A] dark:text-white">Recent blog posts</h2>
                <div className="flex flex-wrap justify-around gap-[32px]  max-xl:gap-[24px]">
                    {posts.slice(-4).map((post: BlogPost) => (
                        <div key={post.id} className="w-[592px] max-xl:w-[377px] flex flex-col justify-between h-fit gap-[10px] max-md:h-[412px]">
                            <img src={post.imageBase} alt={post.title} className="w-[592px] h-[200px]" />
                            <div className="flex flex-col justify-between h-fit gap-[10px]">
                                <p className="text-[#6941C6]">{post.name} {post.date}</p>
                                <div className="flex justify-between ">
                                    <h3 className="font-[600] text-[24px] dark:text-white">{post.title}</h3>
                                    <button onClick={() => navigate(`aboutBlog/${post.id}`)}><img src={`${(theme == "dark") ? "/assets/imges/arrowWhiteUp.png" : "/assets/imges/arrow-up-right.png"}`} alt="arrow" /></button>
                                </div>
                                <p className="text-[#667085] font-[400] text-[16px] dark:text-white">{post.subContent}</p>
                                <div className="flex gap-[8px]">
                                    {
                                        post.category.map((cat: string) => (
                                            <div className="text-[#6941C6] rounded-2xl bg-[#F9F5FF] w-[81px] h-[24px] text-center dark:bg-white">{cat}</div>
                                        ))
                                    }
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col gap-[64px]">
                <h2 className="font-[600] text-[24px] text-[#1A1A1A] dark:text-white">All blog posts</h2>
                <div className="flex flex-wrap justify-around gap-[48px]  max-xl:gap-[24px]">
                    {currentPosts.map((post: BlogPost) => (
                        <div key={post.id} className="w-[384px] h-[444px] max-xl:w-[377px] flex flex-col justify-between max-md:h-[412px]">
                            <img src={post.imageBase} alt={post.title} />
                            <p className="text-[#6941C6]">{post.name} {post.date}</p>
                            <div className="flex justify-between">
                                <h3 className="font-[600] text-[24px] dark:text-white">{post.title}</h3>
                                <button onClick={() => navigate(`aboutBlog/${post.id}`)}><img src={`${(theme == "dark") ? "/assets/imges/arrowWhiteUp.png" : "/assets/imges/arrow-up-right.png"}`} alt="arrow" /></button>
                            </div>
                            <p className="text-[#667085] font-[400] text-[16px] dark:text-white">{post.subContent}</p>
                            <div className="flex gap-[8px]">
                                {
                                    post.category.map((cat: string) => (
                                        <div className="text-[#6941C6] rounded-2xl bg-[#F9F5FF] w-fit h-[24px] text-center dark:bg-white">{cat}</div>
                                    ))
                                }
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between">
                    <button className="flex gap-[5px] dark:text-white" onClick={() => dispatch(setPage(currentPage - 1))}>
                        <img src={`${(theme == "dark" ? "/assets/imges/arrow-left(1).png" : "/assets/imges/arrow-left.png")}`} alt="arrow1" />
                        Previous
                    </button>
                    <button className="flex gap-[5px] dark:text-white " onClick={() => dispatch(setPage(currentPage + 1))}>
                        Next
                        <img src={`${(theme == "dark" ? "/assets/imges/arrow-right(1).png" : "/assets/imges/arrow-right.png")}`} alt="arrow1" />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Blog
