import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { invokeApi } from "../api/apiInvoke.js";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async ({ page, limit, search }) => {
    const queryString = new URLSearchParams({
      page,
      limit,
      search: search.trim().toLowerCase(),
    }).toString();

    const data = await invokeApi(
      `/api/getUserPagination?${queryString}`,
      "GET"
    );
    // console.log("data", data);

    return data.data;
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    totalPages: 1,
    page: 1,
    limit: 5,
    search: "",
    loading: false,
  },
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload?.users || [];
        state.totalPages = action.payload?.totalPages || 1;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { setPage, setSearch } = usersSlice.actions;
export default usersSlice.reducer;
