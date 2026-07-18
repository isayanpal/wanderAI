import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog";
import { FcGoogle } from "react-icons/fc";

export default function LoginDialog({ open, onOpenChange, onLogin, loading }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-wa-bg border border-wa-hairline text-wa-ink sm:rounded-md shadow-2xl p-0 overflow-hidden max-w-sm font-sans">
        <DialogHeader className="p-0">
          <div className="relative h-40 w-full bg-wa-surface border-b border-wa-hairline flex items-center justify-center overflow-hidden">
            <div className="z-10 text-center">
              <span className="text-4xl mb-3 block">✈️</span>
              <h2 className="font-serif text-2xl font-semibold text-wa-ink">
                Wander<span className="italic text-wa-accent">AI</span>
              </h2>
            </div>
          </div>

          <DialogDescription className="p-8 space-y-6 bg-wa-bg">
            <div className="text-center space-y-2">
              <h3 className="font-serif text-xl font-semibold text-wa-ink">
                Welcome back
              </h3>
              <p className="text-wa-muted text-sm leading-relaxed">
                Sign in to save your trips and access your personalized
                itineraries across devices.
              </p>
            </div>

            <Button
              disabled={loading}
              onClick={onLogin}
              className="w-full py-6 flex items-center justify-center gap-3 bg-wa-ink hover:bg-wa-accent-hover text-wa-bg font-bold rounded-full text-base transition-colors duration-200"
            >
              <FcGoogle className="h-6 w-6" />
              Continue with Google
            </Button>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
