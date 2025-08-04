import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

import { AuthSignInDto, AuthSignUpDto, User } from "../types/types.ts";
import { removeToken, setToken } from "./auth-token.ts";

const API_URL = "https://internship-prayer.purrweb.net";

export const signIn = createAsyncThunk<User, AuthSignInDto>(
  "auth/signIn",
  async (data, thunkAPI) => {
    try {
      const response = await axios.post<User>(`${API_URL}/auth/sign-in`, data);
      await setToken(response.data.token);
      return response.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Ошибка входа",
      );
    }
  },
);

export const signUp = createAsyncThunk<User, AuthSignUpDto>(
  "auth/signUp",
  async (data, thunkAPI) => {
    try {
      const response = await axios.post<User>(`${API_URL}/auth/sign-up`, data);
      await setToken(response.data.token);
      return response.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Ошибка регистрации",
      );
    }
  },
);

export const logout = createAsyncThunk("auth/logout", async () => {
  await removeToken();
});
