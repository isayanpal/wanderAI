import { Toaster } from "@/components/ui/sonner";
import { Outlet } from "react-router-dom";
import Header from "./Header";

const Layout = () => (
  <>
    <Header />
    <Toaster />
    <Outlet />
  </>
);

export default Layout;
