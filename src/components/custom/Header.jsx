import { googleLogout } from "@react-oauth/google";
import { AnimatePresence, motion } from "motion/react";
import { Compass, LogOut, Map, Menu, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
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
import { apiFetch } from "@/lib/api";
import { clearUser, getUser } from "@/lib/session";

const fadeInUp = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 },
};

const NAV_LINKS = [
  { to: "/create-trip", label: "Create Trip", icon: PlusCircle },
  { to: "/my-trips", label: "My Trips", icon: Map },
];

function DesktopNav() {
  return (
    <nav
      aria-label="Main"
      className="hidden md:flex items-center gap-1 rounded-full border border-wa-hairline bg-wa-surface/60 p-1"
    >
      {NAV_LINKS.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `rounded-full px-5 py-1.5 text-sm font-semibold transition-all duration-200 ${
              isActive
                ? "bg-wa-bg text-wa-ink shadow-[0_1px_3px_rgba(15,47,58,0.12)]"
                : "text-wa-muted hover:text-wa-ink"
            }`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

function MobileNav({ onNavigate }) {
  return (
    <nav aria-label="Main" className="flex flex-col gap-1.5">
      {NAV_LINKS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors duration-200 ${
              isActive
                ? "bg-wa-surface text-wa-ink"
                : "text-wa-muted hover:bg-wa-surface/60 hover:text-wa-ink"
            }`
          }
        >
          <Icon className="size-5 text-wa-accent" aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

function Avatar({ user, className }) {
  return (
    <img
      src={user.picture}
      alt={user.name ? `${user.name}'s profile` : "User"}
      referrerPolicy="no-referrer"
      className={className}
    />
  );
}

export default function Header() {
  const [user, setUser] = useState(getUser);
  const [openDialog, setOpenDialog] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { loading, login } = useGoogleAuth({
    onSuccess: (userData) => {
      setUser(userData);
      setOpenDialog(false);
      toast.success("Successfully signed in!");
    },
  });

  const handleLogout = async () => {
    googleLogout();
    try {
      await apiFetch("/api/session", { method: "DELETE" });
    } catch (error) {
      console.error("Error ending session:", error);
    }
    clearUser();
    setUser(null);
    setIsMenuOpen(false);
    toast.success("You have been logged out");
    window.location.reload();
  };

  return (
    <motion.header
      className={`font-sans text-wa-ink px-4 py-3 md:px-14 md:py-3.5 sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        scrolled
          ? "bg-wa-bg/85 border-wa-hairline"
          : "bg-wa-bg/60 border-transparent"
      }`}
      initial="initial"
      animate="animate"
      variants={fadeInUp}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link to="/" className="flex items-center gap-2.5 md:col-start-1 justify-self-start">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-wa-accent text-wa-bg">
            <Compass className="size-[18px]" aria-hidden="true" />
          </span>
          <motion.span
            className="font-serif text-xl md:text-2xl font-semibold tracking-tight"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Wander
            <span className="italic text-wa-accent">AI</span>
          </motion.span>
        </Link>

        {user && (
          <div className="md:col-start-2">
            <DesktopNav />
          </div>
        )}

        <AnimatePresence mode="wait">
          {user ? (
            <motion.div
              key="user-menu"
              className="hidden md:flex md:col-start-3 justify-self-end items-center"
              variants={fadeInUp}
            >
              <Popover>
                <PopoverTrigger
                  aria-label="Account menu"
                  className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wa-accent focus-visible:ring-offset-2 focus-visible:ring-offset-wa-bg"
                >
                  <motion.span
                    className="block"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    <Avatar
                      user={user}
                      className="h-10 w-10 rounded-full border-2 border-wa-bg object-cover ring-1 ring-wa-hairline cursor-pointer"
                    />
                  </motion.span>
                </PopoverTrigger>
                <PopoverContent
                  align="end"
                  sideOffset={10}
                  className="w-72 rounded-2xl border-wa-hairline bg-wa-bg p-2 shadow-[0_24px_48px_-24px_rgba(15,47,58,0.4)]"
                >
                  <div className="flex items-center gap-3 rounded-xl bg-wa-surface/60 p-3">
                    <Avatar user={user} className="h-12 w-12 rounded-full object-cover" />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-wa-ink">{user.name}</p>
                      {user.email && (
                        <p className="truncate text-xs text-wa-muted">{user.email}</p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-wa-muted transition-colors duration-200 hover:bg-wa-surface hover:text-wa-ink"
                  >
                    <LogOut className="size-4" aria-hidden="true" />
                    Logout
                  </button>
                </PopoverContent>
              </Popover>
            </motion.div>
          ) : (
            <motion.div
              key="sign-in"
              variants={fadeInUp}
              className="hidden md:block md:col-start-3 justify-self-end"
            >
              <button
                onClick={() => setOpenDialog(true)}
                className="rounded-full bg-wa-ink px-6 py-2.5 text-sm font-semibold text-wa-bg transition-colors duration-200 hover:bg-wa-accent"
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
                aria-label="Open menu"
                className="rounded-full bg-transparent border-wa-hairline text-wa-ink"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-wa-bg text-wa-ink border-wa-hairline">
              <SheetHeader>
                <SheetTitle className="text-wa-ink font-serif">Menu</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-5">
                {user ? (
                  <>
                    <div className="flex items-center gap-3 rounded-xl bg-wa-surface/60 p-3">
                      <Avatar user={user} className="h-11 w-11 rounded-full object-cover" />
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{user.name}</p>
                        {user.email && (
                          <p className="truncate text-xs text-wa-muted">{user.email}</p>
                        )}
                      </div>
                    </div>
                    <MobileNav onNavigate={() => setIsMenuOpen(false)} />
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-wa-hairline px-6 py-2.5 text-sm font-semibold text-wa-ink transition-colors duration-200 hover:border-wa-accent hover:text-wa-accent"
                    >
                      <LogOut className="size-4" aria-hidden="true" />
                      Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      setOpenDialog(true);
                    }}
                    className="w-full rounded-full bg-wa-ink px-6 py-3 text-sm font-semibold text-wa-bg transition-colors duration-200 hover:bg-wa-accent"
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
