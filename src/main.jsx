import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router";
import { Toaster } from "react-hot-toast";
//import
import AppRouter from "./Router/Approuter";


ReactDOM.createRoot(document.getElementById("root")).render(
  <div>
    <RouterProvider router={AppRouter} />
    <Toaster />
  </div>
);
