import { db } from "@/service/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import Hotels from "../components/Hotels";
import InfoSection from "../components/InfoSection";
import PlacesToVisit from "../components/PlacesToVisit";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export default function ViewTrip() {
  const { tripId } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const GetTripData = async () => {
      setLoading(true);
      try {
        const docRef = doc(db, "AITrips", tripId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setTrip(docSnap.data());
        } else {
          toast("No trip found");
        }
      } catch (e) {
        console.error("Error fetching trip", e);
        toast.error("Failed to load trip. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (tripId) {
      GetTripData();
    }
  }, [tripId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-wa-bg">
        <motion.div
          className="relative w-20 h-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="absolute inset-0 border-4 border-wa-hairline rounded-full"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute inset-0 border-4 border-t-wa-accent border-r-transparent border-b-wa-accent border-l-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-wa-accent rounded-full animate-pulse" />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-wa-bg text-wa-ink p-6 md:px-14 md:py-12 font-sans">
      <motion.div
        className="max-w-[1200px] mx-auto space-y-[72px]"
        initial="initial"
        animate="animate"
        variants={fadeInUp}
      >
        <InfoSection trip={trip} />
        <PlacesToVisit trip={trip} />
        <Hotels trip={trip} />
      </motion.div>
    </div>
  );
}
