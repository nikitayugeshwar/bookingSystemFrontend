"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import SideNavbar from "./components/SideNavbar";
import UpperNavbar from "./components/UpperNavbar";

export default function RootLayout({ children }) {
  const router = useRouter();

  useEffect(() => {
    const authenticate = async () => {
      try {
        // First try protected route
        await axios.get("http://localhost:5000/api/admin/protected", {
          withCredentials: true,
        });
      } catch (error) {
        // If access token expired
        if (error.response && error.response.status === 401) {
          try {
            // Call refresh token API
            await axios.post(
              "http://localhost:5000/api/admin/refresh-token",
              {},
              {
                withCredentials: true,
              },
            );

            // Retry protected route
            await axios.get("http://localhost:5000/api/admin/protected", {
              withCredentials: true,
            });
          } catch (refreshError) {
            router.push("/admin/login");
          }
        } else {
          router.push("/admin/login");
        }
      }
    };

    authenticate();
  }, [router]);

  return (
    <html lang="en">
      <body className="bg-gray-100">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <SideNavbar />

          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            <UpperNavbar />

            <main className="flex-1 p-6 overflow-y-auto">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
