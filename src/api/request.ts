import axios, { type AxiosRequestConfig } from 'axios'


const request = async (config: AxiosRequestConfig) => {
    try {
        const response = await axios(config)
        return {
            data: response.data,
            statusCode: response.status,
            error:null
        }
    } catch (err: any) {
        throw {
            data:null,
            statusCode: err.response.status,
            error:err.response.data
        }
    }
}

export default request;