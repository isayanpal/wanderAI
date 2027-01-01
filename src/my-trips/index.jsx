import { getUser } from "@/lib/session";
import { db } from "@/service/firebaseConfig";
import { collection, getDocs, query, where } from "firebase/firestore";
import ContourBackdrop from "@/components/custom/ContourBackdrop";
import { ArrowLeft, ArrowRight, MapPin, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
    const GetUserTrips = async () => {
      const user = getUser();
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

    GetUserTrips();
  }, [navigate]);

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
          className="mb-12 flex flex-col gap-6 border-b border-wa-hairline pb-9 md:flex-row md:items-end md:justify-between"
          variants={itemVariants}
        >
          <div>
            <div className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-wa-accent">
              <span className="h-px w-8 bg-wa-accent" />
              Your library
            </div>
            <h2 className="mb-3 font-serif text-4xl font-semibold leading-[1.05] md:text-6xl">
              My <span className="italic text-wa-accent">Adventures</span>
            </h2>
            <p className="text-[15px] text-wa-muted">
              Manage and revisit your AI-curated journeys.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {!loading && (
              <span className="rounded-full border border-wa-hairline bg-wa-surface/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-wa-muted">
                {userTrips.length} {userTrips.length === 1 ? "trip" : "trips"} found
              </span>
            )}
            <Link
              to="/create-trip"
              className="inline-flex items-center gap-2 rounded-full bg-wa-accent px-5 py-2.5 text-sm font-bold text-wa-bg transition-colors duration-200 hover:bg-wa-accent-hover"
            >
              <Plus className="size-4" />
              New trip
            </Link>
          </div>
        </motion.div>

        {loading ? (
          <motion.div
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            role="status"
            aria-label="Loading your trips"
          >
            {Array.from({ length: itemsPerPage }, (_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-wa-hairline bg-wa-bg"
              >
                <div className="aspect-[4/3] animate-pulse bg-wa-surface" />
                <div className="space-y-3 p-5">
                  <div className="h-6 w-3/4 animate-pulse rounded bg-wa-surface" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-wa-surface" />
                  <div className="mt-5 h-px bg-wa-hairline" />
                  <div className="h-4 w-1/3 animate-pulse rounded bg-wa-surface" />
                </div>
              </div>
            ))}
          </motion.div>
        ) : userTrips.length > 0 ? (
          <>
            <motion.div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                className="mt-16 flex items-center justify-center gap-5"
                variants={itemVariants}
              >
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-wa-hairline px-5 text-sm font-semibold text-wa-ink transition-colors hover:border-wa-accent hover:text-wa-accent disabled:pointer-events-none disabled:opacity-40"
                >
                  <ArrowLeft className="size-4" />
                  Prev
                </button>

                <span className="font-serif text-base italic text-wa-ink">
                  {String(currentPage).padStart(2, "0")}{" "}
                  <span className="text-wa-muted-2">
                    / {String(totalPages).padStart(2, "0")}
                  </span>
                </span>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-wa-accent px-5 text-sm font-bold text-wa-bg transition-colors hover:bg-wa-accent-hover disabled:pointer-events-none disabled:opacity-40"
                >
                  Next
                  <ArrowRight className="size-4" />
                </button>
              </motion.div>
            )}
          </>
        ) : (
          <motion.div
            className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-dashed border-wa-hairline px-4 py-24 text-center"
            variants={itemVariants}
          >
            <ContourBackdrop
              seed="my-trips-empty"
              fade="none"
              className="absolute inset-0 h-full w-full opacity-60"
            />
            <div className="relative flex flex-col items-center">
              <div className="mb-6 grid h-16 w-16 place-items-center rounded-full border border-wa-hairline bg-wa-bg">
                <MapPin className="h-7 w-7 text-wa-accent" />
              </div>
              <h3 className="mb-2 font-serif text-2xl font-semibold">
                No trips found
              </h3>
              <p className="mb-8 max-w-md text-wa-muted">
                It looks like you haven&apos;t planned any trips yet. Start your
                journey by creating your first adventure!
              </p>
              <button
                onClick={() => navigate("/create-trip")}
                className="group flex items-center justify-center gap-2 rounded-full bg-wa-accent px-8 py-3.5 text-base font-bold text-wa-bg transition-colors duration-200 hover:bg-wa-accent-hover"
              >
                <Plus className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
                Create New Trip
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
