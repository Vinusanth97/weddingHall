// import React, { useEffect, useState } from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";

// interface Booking {
//   id: number;
//   userId: number;
//   hallId: number;
//   hallName: string;
//   hallLocation: string;
//   eventDate: string;
//   bookingDate: string;
//   status?: string;
//   paymentStatus?: string;
//   totalPrice: number;
//   services?: string[];
// }

// const BookDetails: React.FC = () => {
//   const { bookingId } = useParams<{ bookingId: string }>();
//   const navigate = useNavigate();

//   const [booking, setBooking] = useState<Booking | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!bookingId) return;

//     fetch(`http://localhost:8085/api/bookings/${bookingId}`)
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success && data.data) {
//           setBooking(data.data);
//         } else {
//           console.error("Booking not found");
//           navigate("/my-bookings");
//         }
//       })
//       .catch((err) => {
//         console.error("Error fetching booking details:", err);
//         navigate("/my-bookings");
//       })
//       .finally(() => setLoading(false));
//   }, [bookingId, navigate]);

//   const getStatusColor = (status?: string) => {
//     if (!status) return "text-gray-500";
//     switch (status.toLowerCase()) {
//       case "confirm":
//         return "text-green-600";
//       case "pending":
//         return "text-yellow-600";
//       case "cancelled":
//         return "text-red-600";
//       default:
//         return "text-gray-500";
//     }
//   };

//   const getPaymentStatusColor = (status?: string) => {
//     if (!status) return "text-gray-500";
//     switch (status.toLowerCase()) {
//       case "paid":
//         return "text-green-600";
//       case "pending":
//         return "text-yellow-600";
//       case "failed":
//         return "text-red-600";
//       default:
//         return "text-gray-500";
//     }
//   };

//   if (loading) return <div className="p-6">Loading booking details...</div>;
//   if (!booking) return <div className="p-6">Booking not found</div>;

//   return (
//     <div className="p-6 max-w-3xl mx-auto">
//       <h2 className="text-2xl font-bold mb-6">
//         Booking Details – {booking.hallName}
//       </h2>

//       <div className="bg-white shadow rounded-lg p-6 space-y-4">
//         <p>
//           <strong>Hall:</strong> {booking.hallName}
//         </p>
//         <p>
//           <strong>Location:</strong> {booking.hallLocation}
//         </p>
//         <p>
//           <strong>Event Date:</strong>{" "}
//           {new Date(booking.eventDate).toLocaleDateString()}
//         </p>
//         <p>
//           <strong>Booking Date:</strong>{" "}
//           {new Date(booking.bookingDate).toLocaleDateString()}
//         </p>
//         <p className={getStatusColor(booking.status)}>
//           <strong>Status:</strong> {booking.status ?? "Unknown"}
//         </p>
//         <p className={getPaymentStatusColor(booking.paymentStatus)}>
//           <strong>Payment:</strong> {booking.paymentStatus ?? "Unknown"}
//         </p>
//         <p>
//           <strong>Total Price:</strong> LKR {booking.totalPrice.toLocaleString()}
//         </p>

//         {booking.services && booking.services.length > 0 && (
//           <div>
//             <strong>Services:</strong>
//             <ul className="list-disc list-inside">
//               {booking.services.map((service, idx) => (
//                 <li key={idx}>{service}</li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>

//       <div className="mt-6">
//         <Link
//           to="/bookings"
//           className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
//         >
//           Back to My Bookings
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default BookDetails;
// STEP 002$$$$$$$$$$$$$
import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

interface Booking {
  id: number;
  userId: number;
  hallId: number;
  hallName: string;
  hallLocation: string;
  eventDate: string;
  bookingDate: string;
  status?: string;
  paymentStatus?: string;
  totalPrice: number;
  services?: string[];
}

const BookDetails: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const navigate = useNavigate();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!bookingId) return;

    fetch(`http://localhost:8085/api/bookings/${bookingId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setBooking(data.data);
        } else {
          console.error("Booking not found");
          navigate("/bookings");
        }
      })
      .catch((err) => {
        console.error("Error fetching booking details:", err);
        navigate("/bookings");
      })
      .finally(() => setLoading(false));
  }, [bookingId, navigate]);

  const getStatusColor = (status?: string) => {
    if (!status) return "text-gray-500";
    switch (status.toLowerCase()) {
      case "confirm":
        return "text-green-600";
      case "pending":
        return "text-yellow-600";
      case "cancelled":
        return "text-red-600";
      default:
        return "text-gray-500";
    }
  };

  const getPaymentStatusColor = (status?: string) => {
    if (!status) return "text-gray-500";
    switch (status.toLowerCase()) {
      case "paid":
        return "text-green-600";
      case "pending":
        return "text-yellow-600";
      case "failed":
        return "text-red-600";
      default:
        return "text-gray-500";
    }
  };

  const canCancelBooking = () => {
    if (!booking) return false;
    const eventDate = new Date(booking.eventDate);
    const today = new Date();
    return (
      booking.status?.toLowerCase() === "confirm" && eventDate > today
    );
  };

  const handleCancelBooking = () => {
    if (!booking) return;
    setUpdating(true);
fetch(`http://localhost:8085/api/bookings/${booking.id}`, {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ status: "CANCELLED" }) // <-- send the new status
})
  .then((res) => res.json())
  .then((data) => {
    if (data.success && data.data) {
      setBooking(data.data); // update local booking status
      alert("Booking cancelled successfully!");
    } else {
      alert("Failed to cancel booking.");
    }
  })
  .catch((err) => {
    console.error("Error cancelling booking:", err);
    alert("Error cancelling booking.");
  })
  .finally(() => setUpdating(false));

  };

  if (loading) return <div className="p-6">Loading booking details...</div>;
  if (!booking) return <div className="p-6">Booking not found</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">
        Booking Details – {booking.hallName}
      </h2>

      <div className="bg-white shadow rounded-lg p-6 space-y-4">
        <p>
          <strong>Hall:</strong> {booking.hallName}
        </p>
        <p>
          <strong>Location:</strong> {booking.hallLocation}
        </p>
        <p>
          <strong>Event Date:</strong>{" "}
          {new Date(booking.eventDate).toLocaleDateString()}
        </p>
        <p>
          <strong>Booking Date:</strong>{" "}
          {new Date(booking.bookingDate).toLocaleDateString()}
        </p>
        <p className={getStatusColor(booking.status)}>
          <strong>Status:</strong> {booking.status ?? "Unknown"}
        </p>
        <p className={getPaymentStatusColor(booking.paymentStatus)}>
          <strong>Payment:</strong> {booking.paymentStatus ?? "Unknown"}
        </p>
        <p>
          <strong>Total Price:</strong> LKR {booking.totalPrice.toLocaleString()}
        </p>

        {booking.services && booking.services.length > 0 && (
          <div>
            <strong>Services:</strong>
            <ul className="list-disc list-inside">
              {booking.services.map((service, idx) => (
                <li key={idx}>{service}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-6 flex gap-4">
        <Link
          to="/bookings"
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
        >
          Back to My Bookings
        </Link>

        {canCancelBooking() && (
          <button
            onClick={handleCancelBooking}
            disabled={updating}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition disabled:opacity-50"
          >
            {updating ? "Cancelling..." : "Cancel Booking"}
          </button>
        )}
      </div>
    </div>
  );
};

export default BookDetails;

