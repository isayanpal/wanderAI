import { Button } from "@/components/ui/button";
import LoginDialog from "@/components/custom/LoginDialog";
import {
  SelectBudgetOptions,
  SelectTravelsList,
} from "@/constants/options";
import { useGoogleAuth } from "@/hooks/useGoogleAuth";
import { apiFetch } from "@/lib/api";
import { getUser } from "@/lib/session";
import { db } from "@/service/firebaseConfig";
import { doc, setDoc } from "firebase/firestore";
import { motion } from "motion/react";
import { useState } from "react";
import {
  AiOutlineLoading3Quarters,
  AiOutlineMinus,
  AiOutlinePlus,
} from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import DestinationSelect from "./components/DestinationSelect";

const fadeInUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export default function CreateTrip() {
  const [formData, setFormData] = useState({ noOfDays: 3 });
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { loading: authLoading, login } = useGoogleAuth({
    onSuccess: () => {
      setOpenDialog(false);
      onGenerateTrip();
    },
  });

  const handleInputChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleDaysChange = (increment) => {
    const currentDays = formData.noOfDays || 1;
    const newDays = increment ? currentDays + 1 : currentDays - 1;
    if (newDays >= 1 && newDays <= 30) {
      handleInputChange("noOfDays", newDays);
    }
  };

  const onGenerateTrip = async () => {
    if (!getUser()) {
      setOpenDialog(true);
      return;
    }

    if (!formData?.location || !formData?.budget || !formData?.traveler) {
      toast.error("Please fill all details correctly!");
      return;
    }

    setLoading(true);
    try {
      const { trip } = await apiFetch("/api/generate-trip", {
        method: "POST",
        body: {
          location: formData.location.label,
          noOfDays: formData.noOfDays,
          traveler: formData.traveler,
          budget: formData.budget,
        },
      });
      await SaveAiTrip(trip);
    } catch (error) {
      console.error("Error generating trip:", error);
      setLoading(false);
      if (error.status === 401) {
        setOpenDialog(true);
        return;
      }
      toast.error("Failed to generate plan. Please try again.");
    }
  };

  const SaveAiTrip = async (TripData) => {
    try {
      const user = getUser();
      const docId = Date.now().toString();
      await setDoc(doc(db, "AITrips", docId), {
        userSelection: formData,
        tripData: TripData,
        userEmail: user?.email,
        id: docId,
      });
      navigate("/view-trip/" + docId);
    } catch (e) {
      console.error("Error saving trip", e);
      toast.error("Failed to save trip. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-wa-bg text-wa-ink py-12 px-6 font-sans">
      <motion.div
        className="max-w-[720px] mx-auto pb-32"
        initial="initial"
        animate="animate"
        variants={containerVariants}
      >
        {/* Header Section */}
        <motion.div
          variants={fadeInUp}
          className="text-center mb-16 space-y-3"
        >
          <h1 className="font-serif text-4xl md:text-5xl font-semibold">
            Plan your <span className="italic text-wa-accent">dream</span>{" "}
            trip
          </h1>
          <p className="text-wa-muted text-base">
            Tell us your preferences - the AI drafts a full itinerary in
            seconds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-10 mb-14">
          {/* Destination */}
          <motion.div variants={fadeInUp}>
            <div className="text-xs tracking-[0.1em] uppercase text-wa-muted font-bold mb-2.5">
              Destination
            </div>
            <DestinationSelect
              onChange={(value) => handleInputChange("location", value)}
            />
          </motion.div>

          {/* Duration */}
          <motion.div variants={fadeInUp}>
            <div className="text-xs tracking-[0.1em] uppercase text-wa-muted font-bold mb-2.5">
              Duration
            </div>
            <div className="flex items-baseline gap-3.5 border-b border-wa-hairline py-2">
              <button
                onClick={() => handleDaysChange(false)}
                disabled={formData.noOfDays <= 1}
                className="w-[26px] h-[26px] rounded-full border border-wa-hairline text-wa-ink hover:border-wa-accent transition-colors flex items-center justify-center disabled:opacity-40"
              >
                <AiOutlineMinus size={13} />
              </button>
              <span className="font-serif text-2xl min-w-[30px] text-center">
                {formData.noOfDays}
              </span>
              <span className="text-xs text-wa-muted uppercase tracking-[0.08em]">
                days
              </span>
              <button
                onClick={() => handleDaysChange(true)}
                disabled={formData.noOfDays >= 30}
                className="ml-auto w-[26px] h-[26px] rounded-full border border-wa-hairline text-wa-ink hover:border-wa-accent transition-colors flex items-center justify-center disabled:opacity-40"
              >
                <AiOutlinePlus size={13} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Budget Section */}
        <motion.div variants={fadeInUp} className="mb-12">
          <div className="text-xs tracking-[0.1em] uppercase text-wa-muted font-bold mb-4">
            Your budget
          </div>
          <div>
            {SelectBudgetOptions.map((item, index) => {
              const selected = formData?.budget === item.title;
              return (
                <div
                  key={item.id}
                  onClick={() => handleInputChange("budget", item.title)}
                  className="flex items-center gap-4 py-[18px] px-1 border-b border-wa-hairline cursor-pointer hover:border-wa-muted-2 transition-colors"
                >
                  <span className="font-serif italic text-xl text-wa-hairline w-7">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <div
                      className={`text-base font-bold mb-0.5 transition-colors duration-200 ${
                        selected ? "text-wa-ink" : "text-wa-ink/80"
                      }`}
                    >
                      {item.title}
                    </div>
                    <div className="text-[13px] text-wa-muted">
                      {item.desc}
                    </div>
                  </div>
                  <div
                    className={`w-[9px] h-[9px] rounded-full transition-colors duration-200 ${
                      selected
                        ? "bg-wa-accent"
                        : "border border-wa-hairline"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Travelers Section */}
        <motion.div variants={fadeInUp}>
          <div className="text-xs tracking-[0.1em] uppercase text-wa-muted font-bold mb-4">
            Traveling crew
          </div>
          <div>
            {SelectTravelsList.map((item, index) => {
              const selected = formData?.traveler === item.people;
              return (
                <div
                  key={item.id}
                  onClick={() => handleInputChange("traveler", item.people)}
                  className="flex items-center gap-4 py-[18px] px-1 border-b border-wa-hairline cursor-pointer hover:border-wa-muted-2 transition-colors"
                >
                  <span className="font-serif italic text-xl text-wa-hairline w-7">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <div
                      className={`text-base font-bold mb-0.5 transition-colors duration-200 ${
                        selected ? "text-wa-ink" : "text-wa-ink/80"
                      }`}
                    >
                      {item.title}
                    </div>
                    <div className="text-[13px] text-wa-muted">
                      {item.desc}
                    </div>
                  </div>
                  <div
                    className={`w-[9px] h-[9px] rounded-full transition-colors duration-200 ${
                      selected
                        ? "bg-wa-accent-2"
                        : "border border-wa-hairline"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      {/* Submit Button */}
      <motion.div
        className="fixed bottom-9 right-12 z-40"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Button
          disabled={loading || authLoading}
          onClick={onGenerateTrip}
          asChild={false}
          className="bg-wa-accent hover:bg-wa-accent-hover text-wa-bg px-8 py-6 rounded-full text-base font-bold shadow-[0_12px_32px_-8px_rgba(8,112,122,0.45)] transition-colors duration-200"
        >
          <motion.span
            className="flex items-center gap-2.5"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            {loading || authLoading ? (
              <AiOutlineLoading3Quarters className="h-5 w-5 animate-spin" />
            ) : (
              "Generate trip"
            )}
          </motion.span>
        </Button>
      </motion.div>

      <LoginDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        onLogin={login}
        loading={authLoading}
      />
    </div>
  );
}
