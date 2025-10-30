import { createContext, useContext, useState, useEffect } from "react";
import { invokeApi } from "../api/apiInvoke";

const PaginationContext = createContext();

export function PaginationProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchUsers = async ({ page, limit, search }) => {
    setLoading(true);
    try {
      const queryString = new URLSearchParams({
        page,
        limit,
        search: search.trim().toLowerCase(),
      }).toString();

      const res = await invokeApi(
        `/api/getUserPagination?${queryString}`,
        "GET"
      );
      setUsers(res.data.users);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUsers({ page, limit, search });
  }, [page, search]);
  return (
    <PaginationContext.Provider
      value={{
        users,
        totalPages,
        page,
        limit,
        search,
        loading,
        setPage,
        setSearch,
        fetchUsers,
      }}
    >
      {children}
    </PaginationContext.Provider>
  );
}

export function usePagination() {
  return useContext(PaginationContext);
}
