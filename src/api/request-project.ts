import request from "./request";


const BASEURL: string = 'http://localhost:3000/project'
export const getUserProjects = async (userId: string) => {
    try {
        const response = await request({
            url:`${BASEURL}/user`,
            params: {id: userId},
            method:'get'
        })
        
        const data = response.data
        return data.data;

    } catch (err: any) {
        console.error(err.message);
    }
}

export const getSpecificProject = async (projectId: string) => {
    try {
        const response = await request({
            url:`${BASEURL}/${projectId}`,
            method:'get'
        })
        const data = response.data
        return data.data;
    } catch (err: any) {
        console.error(err.message);
    }
}