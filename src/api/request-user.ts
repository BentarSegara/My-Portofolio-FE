import request from "./request"


export const getUser = async (id: string) => {
    try {
        const response = await request({
            url: `http://localhost:3000/user/${id}`,
            method: 'get'
        })
        const data = response.data;
        return data.data
    } catch (err: any) {
        console.error(err.message);
    }
}