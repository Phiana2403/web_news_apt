import { object } from "zod";
import axiosClient from "../api/axiosClient";

export const fetchNews = async () => {
    const response = await axiosClient.get("/api/news");
    return response.data;
}

export const storeNews = async (newsData) => {
    const formData = new FormData();
    object.keys(newsData).forEach((key) => {
        formData.append(key, newsData[key]);
    })

    const response = await axiosClient.post("/api/news", formData, {   
        headers: { 
            'Content-Type': 'multipart/form-data'
        }
        
    })

    return response.data;
}

export const updateNews = async (id, newsData) => {
    const formData = new FormData();
    object.keys(newsData).forEach((key) => {
        formData.append(key, newsData[key]);
    });

    const response = await axiosClient.post("/api/news" + id + "?_method=PUT", formData, {   
        headers: { 
            'Content-Type': 'multipart/form-data'
        }
        
    })
    return response.data;
}

export const deleteNews = async (id) => {
    const response = await axiosClient.delete("/api/news/" + id);
    return response.data;
}