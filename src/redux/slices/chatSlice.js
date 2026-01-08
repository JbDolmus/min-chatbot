import { createSlice } from "@reduxjs/toolkit";
import { sendMessage } from "../thunks/chatThunks";

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        answer: "",
        loading: false,
        errorRedux: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(sendMessage.pending, (state) => {
            state.loading = true;
            state.errorRedux = null;
            state.answer = "";
        });
        builder.addCase(sendMessage.fulfilled, (state, action) => {
            
            if (action.payload) {
                state.answer = action.payload.answer;
            } else {
                state.errorRedux = "Ocurrió un error al enviar la consulta.";
            }
        });
        builder.addCase(sendMessage.rejected, (state) => {
            state.loading = false;
            state.errorRedux = "Ocurrió un error al procesar la solicitud.";
            state.answer = "";
        });
    },
});

export default chatSlice.reducer;