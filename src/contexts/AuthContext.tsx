// import React, { createContext, useContext, useState, useEffect } from "react";

// export interface User {
//   id: string;
//   username: string;
//   email: string;
//   phone: string;
//   address: string;
//   role: string;
//   language_preference: "en" | "ta";
// }

// interface AuthContextType {
//   currentUser: User | null;
//   user: User | null;
//   login: (email: string, password: string) => Promise<boolean>;
//   register: (userData: Omit<User, "id"> & { password: string }) => Promise<boolean>;
//   logout: () => void;
//   updateProfile: (userData: Partial<User>) => void;
//   isAdmin: boolean;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used within an AuthProvider");
//   return context;
// };

// export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [user, setUser] = useState<User | null>(null);

//   // Load user from localStorage on mount
//   useEffect(() => {
//     const savedUser = localStorage.getItem("user");
//     if (savedUser) {
//       try {
//         setUser(JSON.parse(savedUser));
//       } catch (error) {
//         console.error("Failed to parse saved user:", error);
//         localStorage.removeItem("user");
//       }
//     }
//   }, []);

//   // Login function
//   const login = async (email: string, password: string): Promise<boolean> => {
//   try {
//     const response = await fetch("http://localhost:8085/api/users/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password }),
//     });

//     if (!response.ok) {
//       const errorData = await response.json();
//       console.error("Login error:", errorData.message || "Unknown error");
//       return false;
//     }

//     const result = await response.json();
//     // result has { success, message, data }
//     const foundUser: User = result.data;  // ✅ pick only `data`
//     setUser(foundUser);
//     localStorage.setItem("user", JSON.stringify(foundUser));
//     return true;
//   } catch (error) {
//     console.error("Login failed:", error);
//     return false;
//   }
// };


//   // // Register function
//   // const register = async (userData: Omit<User, "id"> & { password: string }): Promise<boolean> => {
//   //   try {
//   //     const response = await fetch("http://localhost:8085/api/users/register", {
//   //       method: "POST",
//   //       headers: { "Content-Type": "application/json" },
//   //       body: JSON.stringify(userData),
//   //       credentials: "include",
//   //     });

//   //     if (!response.ok) {
//   //       const errorData = await response.json();
//   //       console.error("Registration error:", errorData.message || "Unknown error");
//   //       return false;
//   //     }

//   //     const newUser: User = await response.json();
//   //     setUser(newUser);
//   //     localStorage.setItem("user", JSON.stringify(newUser));
//   //     return true;
//   //   } catch (error) {
//   //     console.error("Registration failed:", error);
//   //     return false;
//   //   }
//   // };
// const register = async (
//   userData: Omit<User, "id"> & { password: string },
//   onSuccess?: () => void
// ): Promise<boolean> => {
//   try {
//     const response = await fetch("http://localhost:8085/api/users/register", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(userData),
//       credentials: "include",
//     });

//     if (!response.ok) {
//       const errorData = await response.json();
//       console.error("Registration error:", errorData.message || "Unknown error");
//       return false;
//     }

//     // Assuming backend returns { success: true, data: newUser }
//     const result = await response.json();
//     const newUser: User = result.data;

//     console.log("New user created:", newUser);

//     // Do NOT overwrite the current logged-in admin
//     // setUser(newUser);
//     // localStorage.setItem("user", JSON.stringify(newUser));

//     // Optional success callback (redirect, toast, etc.)
//     if (onSuccess) onSuccess();

//     return true;
//   } catch (error) {
//     console.error("Registration failed:", error);
//     return false;
//   }
// };

//   // Logout function
//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("user");
//   };

//   // Update profile function
// // Inside AuthContext.tsx
// // Update profile function
// const updateProfile = async (userData: Partial<User>): Promise<User> => {
//   if (!user?.id) throw new Error("No user ID found");

//   try {
//     const response = await fetch(`http://localhost:8085/api/users/${user.id}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(userData),
//     });

//     const text = await response.text();
//     let responseData: any;

//     try {
//       responseData = text ? JSON.parse(text) : {};
//     } catch {
//       responseData = { message: text || "Unknown error" };
//     }

//     if (!response.ok) {
//       throw new Error(responseData.message || "Failed to update profile");
//     }

//     // Backend returns { success: true, message: "...", data: updatedUser }
//     const updatedUser: User = responseData.data;

//     // Update context and localStorage
//     setUser(updatedUser);
//     localStorage.setItem("user", JSON.stringify(updatedUser));

//     return updatedUser;
//   } catch (err: any) {
//     console.error("Update Profile Error:", err);
//     throw new Error(err.message || "Failed to update profile");
//   }
// };





//   // Check admin role
//   const isAdmin = !!user && user.role?.toUpperCase() === "ADMIN";

//   const value: AuthContextType = {
//     currentUser: user,
//     user,
//     login,
//     register,
//     logout,
//     updateProfile,
//     isAdmin,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };
// $$$$$$$$$$$$$$$$$$$$Step 0002
import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  address: string;
  role: string;
  language_preference: "en" | "ta";
}

interface AuthContextType {
  currentUser: User | null;
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (
    userData: Omit<User, "id"> & { password: string }
  ) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => Promise<User>;
  isAdmin: boolean;
  isProvider: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Failed to parse saved user:", error);
        localStorage.removeItem("user");
      }
    }
  }, []);

  // Login function
  // const login = async (email: string, password: string): Promise<{ success: boolean; message?: string }> => {
  //   try {
  //     const response = await fetch("http://localhost:8085/api/users/login", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ email, password }),
  //     });

  //     const result = await response.json();
  //     if (!response.ok) {
  //       return { success: false, message: result.message || "Login failed" };
  //     }

  //     const foundUser: User = result.data;
  //     setUser(foundUser);
  //     localStorage.setItem("user", JSON.stringify(foundUser));
  //     return { success: true, message: "Login successful" };
  //   } catch (error: any) {
  //     console.error("Login failed:", error);
  //     return { success: false, message: error.message || "Login failed" };
  //   }
  // };
const login = async (email: string, password: string): Promise<{ success: boolean; message?: string }> => {
  try {
    const response = await fetch("http://localhost:8085/api/users/login", {
      credentials: "include", // <-- important for cookies
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const result = await response.json(); // { success, message, data }

    if (!response.ok || !result.success) {
      // Return error message from backend
      return { success: false, message: result.message || "Login failed. Wrong email or password." };
    }

    const foundUser: User = result.data;
    setUser(foundUser);
    localStorage.setItem("user", JSON.stringify(foundUser));

    return { success: true, message: "Login successful" };
  } catch (error: any) {
    console.error("Login failed:", error);
    return { success: false, message: error.message || "Login failed due to server error" };
  }
};

  // Register function
  const register = async (
    userData: Omit<User, "id"> & { password: string }
  ): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await fetch("http://localhost:8085/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        // Backend error message (e.g., email or username exists)
        return { success: false, message: result.message || "Registration failed" };
      }

      const newUser: User = result.data;

      console.log("New user created:", newUser);
      // Do NOT overwrite the current logged-in admin
      // setUser(newUser);
      // localStorage.setItem("user", JSON.stringify(newUser));

      return { success: true, message: "Registration successful" };
    } catch (error: any) {
      console.error("Registration failed:", error);
      return { success: false, message: error.message || "Registration failed" };
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  // Update profile function
  const updateProfile = async (userData: Partial<User>): Promise<User> => {
    if (!user?.id) throw new Error("No user ID found");

    try {
      const response = await fetch(`http://localhost:8085/api/users/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const text = await response.text();
      let responseData: any;

      try {
        responseData = text ? JSON.parse(text) : {};
      } catch {
        responseData = { message: text || "Unknown error" };
      }

      if (!response.ok) {
        throw new Error(responseData.message || "Failed to update profile");
      }

      const updatedUser: User = responseData.data;
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      return updatedUser;
    } catch (err: any) {
      console.error("Update Profile Error:", err);
      throw new Error(err.message || "Failed to update profile");
    }
  };

  const isAdmin = !!user && user.role?.toUpperCase() === "ADMIN";

  const value: AuthContextType = {
    currentUser: user,
    user,
    login,
    register,
    logout,
    updateProfile,
    isAdmin,
    isProvider: !!user && user.role?.toUpperCase() === "SERVICE_PROVIDER",
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
