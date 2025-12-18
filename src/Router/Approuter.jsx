import { createBrowserRouter } from "react-router";
// import
import App from "../App";
import Register from "../Pages/Registerform";
import Login from "./../Pages/Loginform";
import Dashboard from "../Pages/C-dashboard";
import Edashboard from "../Pages/E-dashboard";
import ApplicationFrom from "../Pages/C-dashboard/ApplicationFrom";
import FindJob from "../Pages/C-dashboard/findJob";
import DashboardHome from "../Pages/C-dashboard/Dboard";
import AdminDashboard from "../Pages/Admin/AdminDb";
import SupportPage from "../Pages/HomePage/Customers";

const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/Register",
    element: <Register />,
  },
  {
    path: "/findjob",
    element: <FindJob />,
  },
  {
    path: "/candidate-dashboard",
    element: <Dashboard />,
  },
  {
    path: "/employer-dashboard",
    element: <Edashboard />,
  },
  {
    path: "/apply/:id",
    element: <ApplicationFrom />,
  },
  {
    path: "/admin-dashboard",
    element: <AdminDashboard />,
  },
  {
    path: "/CustomerSupport",
    element: <SupportPage />,
  },
]);

export default AppRouter;
