import { useUser, useClerk } from "@clerk/clerk-react";
import { useMemo, useCallback } from "react";
import { useNavigate } from "react-router";

export function useAuth() {
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();
  const navigate = useNavigate();

  const logout = useCallback(async () => {
    await signOut();
    navigate("/");
  }, [signOut, navigate]);

  return useMemo(
    () => ({
      user: user ? {
        id: user.id,
        email: user.primaryEmailAddress?.emailAddress,
        name: user.fullName || user.firstName || user.primaryEmailAddress?.emailAddress?.split('@')[0] || "Agent",
        imageUrl: user.imageUrl,
      } : null,
      isAuthenticated: !!user,
      isLoading: !isLoaded,
      logout,
      refresh: async () => {
        // Clerk handles refreshing automatically
      },
    }),
    [user, isLoaded, logout],
  );
}
