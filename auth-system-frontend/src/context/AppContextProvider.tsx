import { useState } from "react";
import { AppContext } from "./AppContext";

export type UserValues = {
  username: string,
  email: string,
  password: string,
  role: string
}

export const AppContextProvider = (props) => {

  const [user, setUser] = useState<UserValues>({
    username: "",
    email: "",
    password: "",
    role: ""
  });

  const [auth, setAuth] = useState({
    token: localStorage.getItem("token"),
    role: localStorage.getItem("role"),
  })

  const setAuthData = (token: string | null, role: string | null) => {
    setAuth({ token, role });
    if (token && role) {
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
    }
  }


  const contextValue = {
    auth,
    setAuthData,
    user,
    setUser
  }

  return (
    <AppContext.Provider value={contextValue}>
      {props.children}
    </AppContext.Provider>
  )
}
