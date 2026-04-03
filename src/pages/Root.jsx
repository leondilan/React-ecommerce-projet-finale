import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import {Toaster} from "sonner"

export default function Root() {
  return (
    <>
      <Toaster />
      <Navbar />
      <Outlet />
    </>
  );
}