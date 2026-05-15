import { createSlice } from "@reduxjs/toolkit";
import { blogPosts } from "../../Data/blogData";


const blogSlice = createSlice({
    name: "blog",
    initialState: {
        posts: blogPosts,
        currentPage: 1,
        numPostsPage: 6
    },
    reducers: {
        setPage: (state, action) => {state.currentPage = action.payload },
    },
})

export const { setPage } = blogSlice.actions
export default blogSlice.reducer