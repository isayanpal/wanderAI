import { apiFetch } from "@/lib/api";
import { saveUser } from "@/lib/session";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useState } from "react";
import { toast } from "sonner";

export function useGoogleAuth({ onSuccess } = {}) {
  const [loading, setLoading] = useState(false);

  const fetchUserProfile = (tokenInfo) => {
    setLoading(true);
    axios
      .get(
        `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`,
        {
          headers: {
            Authorization: `Bearer ${tokenInfo?.access_token}`,
            Accept: "Application/json",
          },
        }
      )
      .then(async (res) => {
        const { expiresAt } = await apiFetch("/api/session", {
          method: "POST",
          body: { accessToken: tokenInfo.access_token },
        });
        const user = { ...res.data, sessionExpiresAt: expiresAt };
        saveUser(user);
        setLoading(false);
        onSuccess?.(user);
      })
      .catch((error) => {
        console.error("Error signing in:", error);
        setLoading(false);
        toast.error("Failed to sign in. Please try again.");
      });
  };

  const login = useGoogleLogin({
    onSuccess: (codeResp) => fetchUserProfile(codeResp),
    onError: (error) => console.error(error),
  });

  return { loading, login };
}
