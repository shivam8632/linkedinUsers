import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "/api/users";

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const res = await axios.get(API);
  return res.data.users;
});

export const createUser = createAsyncThunk("users/create", async (payload) => {
  const res = await axios.post(API, payload);
  return res.data;
});

export const updateUser = createAsyncThunk(
  "users/update",
  async ({ id, data }) => {
    const res = await axios.put(`${API}/${id}`, data);
    return res.data;
  }
);

export const deleteUser = createAsyncThunk("users/delete", async (id) => {
  await axios.delete(`${API}/${id}`);
  return id;
});

export const deleteEducation = createAsyncThunk(
  "users/educationDelete",
  async ({ userId, eduId }) => {
    await axios.delete(`${API}/${userId}/education/${eduId}`);
    return { userId, eduId };
  }
);

export const deleteExperience = createAsyncThunk(
  "users/experienceDelete",
  async ({ userId, expId }) => {
    await axios.delete(`${API}/${userId}/experience/${expId}`);
    return { userId, expId };
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState: { items: [], status: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const idx = state.items.findIndex((u) => u.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteEducation.fulfilled, (state, action) => {
        const { userId, eduId } = action.payload;
        const user = state.items.find((u) => u.id === userId);
        if (user && user.education) {
          user.education = user.education.filter((exp) => exp.id !== eduId);
        }
      })
      .addCase(deleteExperience.fulfilled, (state, action) => {
        const { userId, expId } = action.payload;
        const user = state.items.find((u) => u.id === userId);
        if (user && user.experience) {
          user.experience = user.experience.filter((exp) => exp.id !== expId);
        }
      });
  },
});

export default usersSlice.reducer;
