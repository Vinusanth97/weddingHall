// import React, { useState, useEffect } from "react";
// import axios from "axios";

// interface Booking {
//   id: number;
//   hallName: string;
//   userName: string;
//   eventDate: string;
//   totalAmount: number;
//   totalServiceCount: number;
//   status: string;
// }

// const AdminViewAllBooking: React.FC = () => {
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [filterStatus, setFilterStatus] = useState<string>("");
//   const [search, setSearch] = useState<string>("");

//   // ✅ Pagination states
//   const [currentPage, setCurrentPage] = useState<number>(1);
//   const itemsPerPage = 10;

//   useEffect(() => {
//     axios
//       .get("http://localhost:8085/api/bookings")
//       .then((res) => {
//         const data = Array.isArray(res.data) ? res.data : res.data.data || [];
//         setBookings(data);
//         console.log("Bookings fetched:", data);
//       })
//       .catch((err) => console.error("Error fetching bookings:", err));
//   }, []);

//   // ✅ Filtering + Searching
//   const filteredBookings = bookings.filter((b) => {
//     const matchStatus = filterStatus ? b.status === filterStatus : true;
//     const matchSearch = search
//       ? b.userName.toLowerCase().includes(search.toLowerCase())
//       : true;
//     return matchStatus && matchSearch;
//   });

//   // ✅ Pagination logic
//   const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const currentBookings = filteredBookings.slice(
//     startIndex,
//     startIndex + itemsPerPage
//   );

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Total Bookings</h2>
//       <p className="mb-6 text-gray-600">Manage and view all Booking details</p>

//       {/* Filters */}
//       <div className="p-6 mb-6 bg-white rounded shadow">
//         <div className="flex gap-4 mb-6 justify-center items-center">
//           <h2 className="font-bold rounded p-2">Filters</h2>

//           <select
//             className="border rounded p-2"
//             value={filterStatus}
//             onChange={(e) => setFilterStatus(e.target.value)}
//           >
//             <option value="">Status</option>
//             <option value="CONFIRM">CONFIRM</option>
//             <option value="PENDING">PENDING</option>
//             <option value="CANCELLED">CENCELLED</option>
//           </select>

//           <input  
//             type="text"
//             placeholder="Search by Client Name"
//             className="border rounded p-2"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />

//           <button
//             className="bg-blue-600 text-white px-4 py-2 rounded"
//             onClick={() => setCurrentPage(1)} // reset to page 1 on search
//           >
//             Search
//           </button>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full border-collapse border border-gray-300">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="border p-2">Booking ID</th>
//               <th className="border p-2">Hall Name</th>
//               <th className="border p-2">Client Name</th>
//               <th className="border p-2">Event Date</th>
//               <th className="border p-2">Total Amount</th>
//               <th className="border p-2">Services Booked</th>
//               <th className="border p-2">Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {currentBookings.length > 0 ? (
//               currentBookings.map((booking) => (
//                 <tr key={booking.id}>
//                   <td className="border p-2 text-center">{booking.id}</td>
//                   <td className="border p-2">{booking.hallName}</td>
//                   <td className="border p-2">{booking.userName}</td>
//                   <td className="border p-2">{booking.eventDate}</td>
//                   <td className="border p-2">
//                     {booking?.totalAmount?.toLocaleString?.() || "0"}
//                   </td>
//                   <td className="border p-2 text-center">
//                     {booking.totalServiceCount}
//                   </td>
//                   <td className="border p-2 text-center">
//                     <span
//                       className={`px-3 py-1 rounded-full text-white text-sm ${
//                         booking.status === "CONFIRM"
//                           ? "bg-green-500"
//                           : booking.status === "PENDING"
//                           ? "bg-yellow-500"
//                           : "bg-red-500"
//                       }`}
//                     >
//                       {booking.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   className="border p-4 text-center text-gray-500"
//                   colSpan={7}
//                 >
//                   No bookings found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* ✅ Pagination controls */}
//       <div className="flex justify-center items-center mt-6 gap-2">
//         <button
//           className="px-3 py-1 border rounded disabled:opacity-50"
//           onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//           disabled={currentPage === 1}
//         >
//           Prev
//         </button>

//         <span className="px-3">
//           Page {currentPage} of {totalPages}
//         </span>

//         <button
//           className="px-3 py-1 border rounded disabled:opacity-50"
//           onClick={() =>
//             setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//           }
//           disabled={currentPage === totalPages || totalPages === 0}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AdminViewAllBooking;
// @@@@@@@@@@@@@@@@@@@@@@STEP 002
import React, { useState, useEffect } from "react";
import axios from "axios";

interface Booking {
  id: number;
  hallName: string;
  userName: string;
  eventDate: string;
  totalAmount: number;
  totalServiceCount: number;
  status: string;
}

const AdminViewAllBooking: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [search, setSearch] = useState<string>("");

  // Pagination
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = () => {
    axios
      .get("http://localhost:8085/api/bookings")
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : res.data.data || [];
        setBookings(data);
      })
      .catch((err) => console.error("Error fetching bookings:", err));
  };

  // Update booking status
  const updateStatus = (id: number, status: string) => {
    axios
      .put(`http://localhost:8085/api/bookings/${id}`, { status })
      .then(() => {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status } : b))
        );
      })
      .catch((err) => console.error("Error updating status:", err));
  };

  // Filtering + Searching
  const filteredBookings = bookings.filter((b) => {
    const matchStatus = filterStatus ? b.status === filterStatus : true;
    const matchSearch = search
      ? b.userName.toLowerCase().includes(search.toLowerCase())
      : true;
    return matchStatus && matchSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBookings = filteredBookings.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Total Bookings</h2>
      <p className="mb-6 text-gray-600">Manage and view all Booking details</p>

      {/* Filters */}
      <div className="p-6 mb-6 bg-white rounded shadow">
        <div className="flex gap-4 mb-6 justify-center items-center">
          <h2 className="font-bold rounded p-2">Filters</h2>

          <select
            className="border rounded p-2"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">Status</option>
            <option value="CONFIRM">CONFIRM</option>
            <option value="PENDING">PENDING</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>

          <input
            type="text"
            placeholder="Search by Client Name"
            className="border rounded p-2"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={() => setCurrentPage(1)}
          >
            Search
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Booking ID</th>
              <th className="border p-2">Hall Name</th>
              <th className="border p-2">Client Name</th>
              <th className="border p-2">Event Date</th>
              <th className="border p-2">Total Amount</th>
              <th className="border p-2">Services Booked</th>
              <th className="border p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {currentBookings.length > 0 ? (
              currentBookings.map((booking) => (
                <tr key={booking.id}>
                  <td className="border p-2 text-center">{booking.id}</td>
                  <td className="border p-2">{booking.hallName}</td>
                  <td className="border p-2">{booking.userName}</td>
                  <td className="border p-2">{booking.eventDate}</td>
                  <td className="border p-2">
                    {booking?.totalAmount?.toLocaleString?.() || "0"}
                  </td>
                  <td className="border p-2 text-center">
                    {booking.totalServiceCount}
                  </td>
                  <td className="border p-2 text-center">
                    <select
                      value={booking.status}
                      className={`px-3 py-1 rounded-full text-white text-sm ${
                        booking.status === "CONFIRM"
                          ? "bg-green-500"
                          : booking.status === "PENDING"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                      onChange={(e) =>
                        updateStatus(booking.id, e.target.value)
                      }
                    >
                      <option value="CONFIRM">CONFIRM</option>
                      <option value="PENDING">PENDING</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  className="border p-4 text-center text-gray-500"
                  colSpan={7}
                >
                  No bookings found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center mt-6 gap-2">
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        <span className="px-3">
          Page {currentPage} of {totalPages}
        </span>

        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages || totalPages === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminViewAllBooking;
