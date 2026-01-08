import { combineReducers } from "@reduxjs/toolkit";
import chatSlice from "./slices/chatSlice";

const rootReducer = combineReducers({
  answer: chatSlice
});

export default rootReducer;