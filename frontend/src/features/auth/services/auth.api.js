import api from "../../../api/axios";

// register user
export const registerUser = async (data) => {
    const response = await api.post("/auth/register", data);
    return response.data;
};

// login user
export const loginUser = async (data) => {
    const response = await api.post("/auth/login", data);
    return response.data;
};