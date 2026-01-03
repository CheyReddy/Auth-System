import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import type { UserValues } from "../../context/AppContextProvider";
import './Dashboard.css'

const Dashboard = () => {
  const { auth } = useContext(AppContext) as unknown as { auth: UserValues }

  return (
    <div>
      {auth?.role === "" && (<div>Dashboard</div>)}
      {auth?.role !== "" && (<div>{auth?.role === "ROLE_ADMIN" ? "Admin" : "User"} Dashboard</div>)}
    </div>
  )
}

export default Dashboard;
