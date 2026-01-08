import { createAsyncThunk } from "@reduxjs/toolkit";


export const sendMessage = createAsyncThunk("chat/sendMessage", async(data) => {
    const response = await fetch(import.meta.env.VITE_API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "key": import.meta.env.VITE_KEY
        },
        body: JSON.stringify(data)
    });
    const jsonResponse = await response.json();
    return jsonResponse;
})