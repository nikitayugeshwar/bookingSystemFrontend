"use client";
import UpperNavbar from "./components/UpperNavbar";
import SideNavbar from "./components/SideNavbar";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function RootLayout({ children }) {
  const router = useRouter();

  useEffect(() => {
    const authrorization = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/user/protected",
          { withCredentials: true },
        );
        if (!response.data.success) {
          router.push("/user/login");
        }
      } catch (error) {
        router.push("/user/login");
      }
    };

    authrorization();
  }, []);
  return (
    <html lang="en" className={` h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <div className="w-full flex flex-col">
          <UpperNavbar />
          <div className="w-full flex flex-row">
            <SideNavbar />
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
