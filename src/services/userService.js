import axios from "axios";

const API = "https://jsonplaceholder.typicode.com/users";

export const getUsers = async () => {
    const response = await axios.get(API);
    return response.data;
};

export const createUser = async (user) => {
    const response = await axios.post(API, user);
    return response.data;
};

export const updateUser = async (id) => {
    const response = await axios.put(`${API}/${id}`, {
        name: "Firdavis User",
        email: "Firdavis@gmail.com",
    });

    return response.data;
};

export const deleteUser = async (id) => {
    const response = await axios.delete(`${API}/${id}`);
    return response.data;
};