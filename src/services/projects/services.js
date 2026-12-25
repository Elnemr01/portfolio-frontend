import client from "@/api/axios";

export const getAllProjectsFn= async(page)=> {
    const res = await client.get("/api/projects", { params: { page } })
    return res.data
}



export const getAllProjectByIdFn= async(id)=> {
    const res = await client.get(`/api/projects/${id}`)
    return res.data
}