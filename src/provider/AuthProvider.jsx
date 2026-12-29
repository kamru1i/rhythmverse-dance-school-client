import { createContext, useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import axios from "axios";
import { auth } from "../firebase/firebase.config";
import { API_BASE_URL } from "../config/api";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const DEMO_ACCOUNTS = {
  student: {
    role: "student",
    label: "Demo Student",
    email: "demo.student@rhythmversedance.com",
    password: "DemoUser@2026!",
    name: "Aria Demo Student",
    image:
      "https://ui-avatars.com/api/?name=Aria+Student&background=be185d&color=fff&size=256",
    redirect: "/dashboard/mySelectedClass",
    description: "Browse, wishlist, select, pay & earn certificates",
  },
  instructor: {
    role: "instructor",
    label: "Demo Instructor",
    email: "demo.instructor@rhythmversedance.com",
    password: "DemoUser@2026!",
    name: "Julian Demo Mentor",
    image:
      "https://ui-avatars.com/api/?name=Julian+Mentor&background=7c3aed&color=fff&size=256",
    redirect: "/dashboard/instructorOverview",
    description: "Add classes, view analytics & manage seats",
  },
  admin: {
    role: "admin",
    label: "Demo Admin",
    email: "demo.admin@rhythmversedance.com",
    password: "DemoUser@2026!",
    name: "Elena Demo Admin",
    image:
      "https://ui-avatars.com/api/?name=Elena+Admin&background=0f766e&color=fff&size=256",
    redirect: "/dashboard/adminOverview",
    description: "Revenue charts, approve classes & manage roles",
  },
};

const googleProvider = new GoogleAuthProvider();
const THEME_STORAGE_KEY = "rhythmverse-theme";

const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const themeAttr = dark ? "rhythm-dark" : "rhythm-light";
    document.documentElement.setAttribute("data-theme", themeAttr);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }, [dark]);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password).catch(
      (err) => {
        setLoading(false);
        throw err;
      }
    );
  };

  const updateUserProfile = async (name, photo) => {
    if (!auth.currentUser) return undefined;
    await updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    });
    setUser(auth.currentUser);
    return undefined;
  };

  const googleLogin = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider).catch((err) => {
      setLoading(false);
      throw err;
    });
  };

  const loginUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password).catch((err) => {
      setLoading(false);
      throw err;
    });
  };

  const demoLogin = async (roleKey) => {
    const account = DEMO_ACCOUNTS[roleKey];
    if (!account) {
      throw new Error("Unknown demo role");
    }
    setLoading(true);
    let cred;
    try {
      cred = await signInWithEmailAndPassword(
        auth,
        account.email,
        account.password
      );
    } catch (err) {
      if (
        err?.code === "auth/invalid-credential" ||
        err?.code === "auth/user-not-found"
      ) {
        try {
          cred = await createUserWithEmailAndPassword(
            auth,
            account.email,
            account.password
          );
          await updateProfile(cred.user, {
            displayName: account.name,
            photoURL: account.image,
          });
        } catch (createErr) {
          setLoading(false);
          throw createErr;
        }
      } else {
        setLoading(false);
        throw err;
      }
    }

    try {
      if (!cred.user.displayName) {
        await updateProfile(cred.user, {
          displayName: account.name,
          photoURL: account.image,
        });
      }
      const token = await cred.user.getIdToken(true);
      await axios.put(
        `${API_BASE_URL}/users`,
        {
          name: cred.user.displayName || account.name,
          email: account.email,
          image: cred.user.photoURL || account.image,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(auth.currentUser);
      setLoading(false);
      return { cred, redirect: account.redirect };
    } catch (syncErr) {
      setLoading(false);
      throw syncErr;
    }
  };

  const logOut = () => {
    setLoading(true);
    localStorage.removeItem("access-token");
    return signOut(auth).catch((err) => {
      setLoading(false);
      throw err;
    });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        localStorage.removeItem("access-token");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const authInfo = {
    user,
    loading,
    setLoading,
    createUser,
    updateUserProfile,
    googleLogin,
    loginUser,
    demoLogin,
    logOut,
    setDark,
    dark,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
