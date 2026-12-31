import axios from  "axios";

export const setUpAxios = () => {
    axios.defaults.baseURL = `${process.env.NEXT_PUBLIC_SPRING_API_URL}/api/v1`;
}