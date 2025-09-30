import Navbar from "../Navbar";
import { Outlet } from "react-router-dom";

const AppLayout = () => (
  <>
    <Navbar />
    <Outlet />
  </>
);

export { AppLayout };
