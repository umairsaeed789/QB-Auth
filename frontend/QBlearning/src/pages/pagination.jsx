// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchUsers, setPage, setSearch } from "../store/usersSlice";
import { usePagination } from "../context/PaginationContext";

export default function Pagination() {
  // const dispatch = useDispatch();
  // const { users, totalPages, page, limit, search, loading } = useSelector(
  //   (s) => s.users
  // );

  // useEffect(() => {
  //   dispatch(fetchUsers({ page, limit, search }));
  // }, [page]);

  // const handleKeyPress = (e) => {
  //   if (e.key === "Enter") {
  //     dispatch(setPage(1));
  //     dispatch(fetchUsers({ page: 1, limit, search }));
  //   }
  // };

  // const handleSearchClick = () => {
  //   dispatch(setPage(1));
  //   dispatch(fetchUsers({ page: 1, limit, search }));
  // };

  // const handlePageChange = (newPage) => {
  //   dispatch(setPage(newPage));
  // };

  const {
    users,
    totalPages,
    limit,
    page,
    search,
    loading,
    setSearch,
    setPage,
    fetchUsers,
  } = usePagination();

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      setPage(1);
      fetchUsers({ page: 1, limit, search });
    }
  };

  const handleSearchClick = () => {
    setPage(1);
    fetchUsers({ page: 1, limit, search });
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  return (
    <div className="p-4 max-w-full">
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          className="border px-3 py-2 flex-1 rounded sm:rounded-l sm:rounded-r-none"
          value={search}
          // onChange={(e) => dispatch(setSearch(e.target.value))}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Search user..."
        />
        <button
          type="button"
          onClick={handleSearchClick}
          className="bg-blue-600 text-white px-4 py-2 rounded sm:rounded-l-none sm:rounded-r hover:bg-blue-700 transition"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-gray-500 text-center">Loading...</p>}

      {!loading && users.length > 0 && (
        <div className="overflow-x-auto rounded-xl shadow-md border border-gray-200">
          <table className="w-full text-sm min-w-[400px]">
            <thead>
              <tr className="bg-blue-600 text-white text-xs uppercase tracking-wide">
                <th className="px-2 py-3 text-center text-base rounded-tl-xl">
                  Ser
                </th>
                <th className="px-4 py-3 text-left text-base">Name</th>
                <th className="px-4 py-3 text-left text-base rounded-tr-xl">
                  Email
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr
                  key={u._id}
                  className={`transition ${
                    i % 2 === 0 ? "bg-white" : "bg-gray-100"
                  } hover:bg-blue-100`}
                >
                  <td className="px-2 text-center text-sm sm:text-base py-3">
                    {(page - 1) * limit + i + 1}
                  </td>
                  <td className="px-4 py-3 text-sm sm:text-base">
                    {u.firstName} {u.lastName}
                  </td>
                  <td className="px-4 py-3 text-sm sm:text-base">{u.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && users.length > 0 && (
        <div className="flex items-center justify-center gap-2 mt-6 overflow-x-auto py-2">
          {Array.from({ length: Number(totalPages) || 1 }, (_, i) => {
            const pageNumber = i + 1;
            const isActive = page === pageNumber;
            return (
              <button
                key={pageNumber}
                onClick={() => handlePageChange(pageNumber)}
                className={`px-4 py-2 rounded-full border whitespace-nowrap text-sm sm:text-base transition
                  ${
                    isActive
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white hover:bg-blue-50"
                  }`}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>
      )}

      {!loading && users.length === 0 && (
        <p className="mt-4 text-gray-500 text-center">No users found.</p>
      )}
    </div>
  );
}
