import AppSidebar from "@/components/Sidebar/AppSidebar";
import AppNavbar from "@/components/Topbar/AppNavbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { NavbarProvider } from "@/context/NavbarContext";
import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="absolute inset-0 bg-main-img bg-cover bg-center" />
      <div className="absolute inset-0 bg-bgapp/70" />
      <div className="relative z-10 flex h-screen w-full">
        <SidebarProvider>
          <NavbarProvider>
            <AppSidebar />
            <div className="flex flex-col flex-1 min-w-0 h-full">
              <AppNavbar />
              <main className="px-5 py-5 flex-1 overflow-y-auto">{children}</main>
            </div>
          </NavbarProvider>
        </SidebarProvider>
      </div>
    </>
  );
}
