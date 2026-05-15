import { useNavigate, useParams } from "react-router-dom"
import { useSelector } from "react-redux"
import type { RootState } from "../../redux/Store/store"
import NewSubLatter from "../../assets/Components/NewSubLatter/NewSubLatter"

const AboutBlog = () => {
    const { id } = useParams()
    const { posts } = useSelector((state: RootState) => state.blog)
    const post = posts.find(p => p.id === Number(id))
    const navigate = useNavigate()
    return (
        <div className="flex flex-col gap-[74px]">
            <div className="flex gap-6 max-md:flex-col-reverse">
                <div className="w-1/3 flex flex-col gap-[32px] max-md:w-full ">
                    <h2 className="font-[600] text-[24px] text-[#1A1A1A] dark:text-white">Recent blog posts</h2>
                    {posts.slice(-9).map(post => (
                        <div key={post.id} className="flex flex-col gap-[32px] ">
                            <img src={post.imageBase} alt={post.title} className="w-full  max-md:h-[240px]" />
                            <p className="text-[#6941C6]">{post.name} {post.date}</p>
                            <div className="flex justify-between">
                                <h3 className="font-[600] text-[24px] dark:text-white">{post.title}</h3>
                                <button onClick={() => navigate(`/aboutBlog/${post.id}`)}><img src="/assets/imges/arrow-up-right.png" alt="arrow" className="w-[24px] h-[24px] bg-white " /></button>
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
                <div className="w-2/3 max-md:w-full flex flex-col gap-[32px]">
                    <p className="text-[#6941C6]">{post?.name} {post?.date}</p>
                    <h1 className="text-2xl font-bold my-4 dark:text-white">{post?.title}</h1>
                    <img src={post?.imageBase} className="w-full h-[426px] object-cover rounded " />
                    <p className="dark:text-white">{post?.content}</p>
                    {post?.sections?.map((sec, index) => (
                        <div key={index} className="mt-6 flex flex-col gap-[32px]">
                            <img src={sec.image} className="w-full h-[498px] object-cover rounded" />
                            <p className="mt-2 dark:text-white">{sec.text}</p>
                        </div>
                    ))}
                    <div className="max-xl:hidden">
                        <NewSubLatter />
                    </div>
                </div>
            </div>
            <div className="xl:hidden">
                <NewSubLatter />
            </div>
        </div>
    )
}

export default AboutBlog
