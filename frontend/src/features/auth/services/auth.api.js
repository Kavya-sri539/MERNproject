import axios from 'axios';
// {
//     withCredentials:true is repetitive 
//create instace of axios with base url and withCredentials:true so that we don't have to write it again and again in every request
// }
const api=axios.create({
    baseURL:"http://localhost:3000/api/auth",
    withCredentials:true
})
//USE api.get intead of axios.get and api.post instead of axios.post
// export async function register({username,email,password}){
//    try{
//      const response=await axios.post("http://localhost:3000/api/auth/register",{username,email,password},
//         {
//             withCredentials:true,
//         }
//     )
//     //if u r sending request to BE using axios by default cookies access
//     //  is not given to server so we use flag withCredentials:true to give access to cookies to server so cookies can be set in the browser and sent to server in subsequent requests
//     return response.data;

//    }catch(err){
//         console.log(err);
//    }
// }   
export async function register({ username, email, password }) {
    const response = await api.post("/register",{ username, email, password });
    return response.data;
}

export async function login({ email, password }) {
    const response = await api.post("/login", {
        email,
        password
    });

    return response.data;
}

export async function logout() {
    const response = await api.get("/logout");
    return response.data;
}

export async function getMe() {
    const response = await api.get("/get-me");
    return response.data;
}