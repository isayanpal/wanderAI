import { googleLogout } from "@react-oauth/google";
import { AnimatePresence, motion } from "motion/react";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import LoginDialog from "@/components/custom/LoginDialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useGoogleAuth } from "@/hooks/useGoogleAuth";

const fadeInUp = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 },
};

export default function Header() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch (error) {
      console.error("Error parsing user data from localStorage:", error);
      return null;
    }
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { loading, login } = useGoogleAuth({
    onSuccess: (userData) => {
      setUser(userData);
      setOpenDialog(false);
      toast.success("Successfully signed in!");
    },
  });

  const handleLogout = () => {
    googleLogout();
    localStorage.removeItem("user");
    setUser(null);
    setIsMenuOpen(false);
    toast.success("You have been logged out");
    window.location.reload();
  };

  const NavItems = () => (
    <>
      <Link
        to="/create-trip"
        className="text-sm text-wa-muted hover:text-wa-ink transition-colors duration-200"
      >
        Create Trip
      </Link>
      <Link
        to="/my-trips"
        className="text-sm text-wa-muted hover:text-wa-ink transition-colors duration-200"
      >
        My Trips
      </Link>
    </>
  );

  return (
    <motion.header
      className="font-sans text-wa-ink p-4 md:px-14 md:py-5 bg-wa-bg sticky top-0 z-50 border-b border-wa-hairline"
      initial="initial"
      animate="animate"
      variants={fadeInUp}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <motion.div
            className="font-serif text-xl md:text-2xl font-semibold tracking-tight"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Wander
            <span className="italic text-wa-accent">AI</span>
          </motion.div>
        </Link>

        <AnimatePresence mode="wait">
          {user ? (
            <motion.div
              key="user-menu"
              className="hidden md:flex items-center space-x-7"
              variants={fadeInUp}
            >
              <NavItems />
              <Popover>
                <PopoverTrigger>
                  <motion.img
                    src={user.picture}
                    alt="User"
                    className="h-9 w-9 rounded-full border border-wa-hairline cursor-pointer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  />
                </PopoverTrigger>
                <PopoverContent className="bg-wa-surface border-wa-hairline">
                  <div className="flex flex-col items-center gap-4 p-4">
                    <img
                      src={user.picture}
                      alt="User"
                      className="h-16 w-16 rounded-full"
                    />
                    <p className="text-wa-ink font-semibold">{user.name}</p>
                    <Button
                      variant="destructive"
                      onClick={handleLogout}
                      className="w-full rounded-full"
                    >
                      Logout
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </motion.div>
          ) : (
            <motion.div
              key="sign-in"
              variants={fadeInUp}
              className="hidden md:block"
            >
              <button
                onClick={() => setOpenDialog(true)}
                className="px-6 py-2.5 rounded-full border border-wa-hairline text-sm font-semibold text-wa-ink hover:border-wa-accent hover:text-wa-accent-hover transition-colors duration-200"
              >
                Sign in
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="bg-transparent border-wa-hairline text-wa-ink"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-wa-bg text-wa-ink border-wa-hairline">
              <SheetHeader>
                <SheetTitle className="text-wa-ink font-serif">
                  Menu
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col space-y-5">
                {user ? (
                  <>
                    <div className="flex items-center space-x-4 mb-2">
                      <img
                        src={user.picture}
                        alt="User"
                        className="h-10 w-10 rounded-full"
                      />
                      <p className="font-semibold">{user.name}</p>
                    </div>
                    <NavItems />
                    <Button
                      variant="destructive"
                      onClick={handleLogout}
                      className="w-full rounded-full"
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      setOpenDialog(true);
                    }}
                    className="w-full px-6 py-2.5 rounded-full border border-wa-hairline text-sm font-semibold text-wa-ink hover:border-wa-accent hover:text-wa-accent-hover transition-colors duration-200"
                  >
                    Sign in
                  </button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <LoginDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        onLogin={login}
        loading={loading}
      />
    </motion.header>
  );
}
