import { db } from "@/service/firebaseConfig";
import { collection, getDocs, query, where } from "firebase/firestore";
import { MapPin, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserTripCard from "./components/UserTripCard";

/**
 * Animation variants for stagger effects
 */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function MyTrips() {
  const navigate = useNavigate();
  const [userTrips, setUserTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Show 6 trips per page for a nice grid

  useEffect(() => {
    GetUserTrips();
  }, []);

  const GetUserTrips = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      navigate("/");
      return;
    }
    const q = query(
      collection(db, "AITrips"),
      where("userEmail", "==", user?.email)
    );

    try {
      const querySnapshot = await getDocs(q);
      const trips = [];
      querySnapshot.forEach((doc) => {
        trips.push({ id: doc.id, ...doc.data() });
      });
      // Sort trips by newest first if possible, or just reverse to show latest added
      // Assuming no timestamp, just reversing order of addition usually flows better, or use sorting if field exists
      setUserTrips([...trips].reverse());
    } catch (error) {
      console.error("Error fetching trips:", error);
    } finally {
      setLoading(false);
    }
  };

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTrips = userTrips.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(userTrips.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-wa-bg text-wa-ink p-6 md:px-14 md:py-14 font-sans">
      <motion.div
        className="max-w-[1360px] mx-auto"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Header Section */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-baseline mb-12 border-b border-wa-hairline pb-6"
          variants={itemVariants}
        >
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-2">
              My Adventures
            </h2>
            <p className="text-wa-muted text-[15px]">
              Manage and revisit your AI-curated journeys.
            </p>
          </div>

          <span className="text-xs tracking-[0.08em] uppercase text-wa-muted mt-4 md:mt-0">
            {userTrips.length} {userTrips.length === 1 ? "trip" : "trips"}{" "}
            found
          </span>
        </motion.div>

        {loading ? (
          <motion.div
            className="flex flex-col justify-center items-center h-64 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-12 h-12 border-2 border-wa-hairline border-t-wa-accent rounded-full animate-spin" />
            <p className="text-wa-muted animate-pulse">
              Loading your trips...
            </p>
          </motion.div>
        ) : userTrips.length > 0 ? (
          <>
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 gap-x-9">
              <AnimatePresence mode="wait">
                {currentTrips.map((trip, index) => (
                  <motion.div
                    key={trip.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 18 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <UserTripCard trip={trip} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <motion.div
                className="flex justify-center items-center mt-[72px] gap-7"
                variants={itemVariants}
              >
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="text-[13px] text-wa-muted hover:text-wa-ink disabled:opacity-40 disabled:hover:text-wa-muted transition-colors"
                >
                  &larr; Prev
                </button>

                <span className="font-serif italic text-base">
                  {String(currentPage).padStart(2, "0")}{" "}
                  <span className="text-wa-hairline">
                    - {String(totalPages).padStart(2, "0")}
                  </span>
                </span>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="text-[13px] text-wa-accent font-semibold disabled:opacity-40 disabled:text-wa-muted transition-colors"
                >
                  Next &rarr;
                </button>
              </motion.div>
            )}
          </>
        ) : (
          <motion.div
            className="flex flex-col items-center justify-center py-20 px-4 text-center border border-dashed border-wa-hairline rounded"
            variants={itemVariants}
          >
            <div className="mb-6">
              <MapPin className="w-10 h-10 text-wa-accent" />
            </div>
            <h3 className="font-serif text-2xl font-semibold mb-2">
              No trips found
            </h3>
            <p className="text-wa-muted max-w-md mb-8">
              It looks like you haven't planned any trips yet. Start your
              journey by creating your first adventure!
            </p>
            <button
              onClick={() => navigate("/create-trip")}
              className="group flex items-center justify-center gap-2 px-8 py-3.5 bg-wa-accent text-wa-bg rounded-full text-base font-bold hover:bg-wa-accent-hover transition-colors duration-200"
            >
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              Create New Trip
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
