"use client";

import { useEffect, useState } from "react";
import Api from "@/app/_utils/Api";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import  AlertDelete  from "./_components/AlertDelete";
import { Button } from "@/components/ui/button";
export default function Page() {
  const [mybooking, setMybooking] = useState([]);
  const { user } = useKindeBrowserClient();

  useEffect(() => {
    if (user?.email) {
      getMyBooking();
    }
  }, [user]);

  const getMyBooking = () => {
    Api.getMyBooking(user.email)
      .then((resp) => {
        setMybooking(resp.data.data);
      })
      .catch((err) => {
        console.error("Error fetching bookings:", err);
      });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Time</th>
              <th className="px-4 py-2 text-left">Doctor</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {mybooking.length > 0 ? (
              mybooking.map((booking) => (
                <tr key={booking.id} className="border-t">
                  <td className="px-4 py-2">{booking.userName}</td>
                  <td className="px-4 py-2">{booking.Date}</td>
                  <td className="px-4 py-2">{booking.Time}</td>
                  <td className="px-4 py-2">{booking.doctor?.name}</td>
                  <td><AlertDelete booking={booking} OnDelete={getMyBooking}/></td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-4 py-4 text-center text-gray-500">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

