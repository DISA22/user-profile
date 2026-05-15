import axios from "axios";

const API_URL = "http://localhost:8080/users/profile";

export async function getProfile() {
    const response = await axios.get(API_URL);
    return response.data;
}

export async function updateProfile(profile) {
    const response = await axios.put(API_URL, profile);
    return response.data;
}