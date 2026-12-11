import { useAuth } from "@/auth/auth-provider";
import { db } from "@/config/firebase.config";
import { LoaderPage } from "@/routes/loader-page";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";

const AuthHandler = () => {
  const { isSignedIn, user, isLoaded } = useAuth();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user) return;

    let active = true;

    const storeUserData = async () => {
      setLoading(true);
      try {
        const userRef = doc(db, "users", user.id);
        const userSnap = await getDoc(userRef);
        const existingUser = userSnap.data();
        const userMetadata = user.user_metadata;

        const userData = {
          id: user.id,
          name:
            userMetadata?.full_name ||
            userMetadata?.name ||
            "Anonymous",
          email: user.email || existingUser?.email || "N/A",
          imageUrl:
            userMetadata?.avatar_url ||
            userMetadata?.picture ||
            existingUser?.imageUrl ||
            "",
          updatedAt: serverTimestamp(),
          ...(!userSnap.exists()
            ? { role: "user", createdAt: serverTimestamp() }
            : {}),
        };

        await setDoc(userRef, userData, { merge: true });
      } catch (error) {
        console.error("Error storing user data:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    void storeUserData();

    return () => {
      active = false;
    };
  }, [isLoaded, isSignedIn, user]);

  if (loading) return <LoaderPage />;

  return null;
};

export default AuthHandler;
