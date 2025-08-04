"use client"
import { useEffect, useState } from "react"
import Api from "@/app/_utils/Api"
import Booking from "../_components/Booking"
export default function page({params}) {
    const [DoctorsDetails,SetDoctorsDetails] = useState()
    useEffect(()=>{
        getDoctorsDetails();
    },[])
      const getDoctorsDetails = () => {
        Api.getDoctorsDetails(params.id)
          .then((resp) => {
            SetDoctorsDetails(resp.data.data);
          })
          .catch((err) => {
            console.error("Error fetching categories:", err);
          });
      };
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl mt-10">
        <h1 className="text-lime-600 font-bold text-4xl mb-10">
        <span className="text-black mr-2">About</span>Doctor
      </h1>
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <img
          src={`http://localhost:1337${DoctorsDetails?.img[0].url}`}
          alt="Doctor"
          className="w-40 h-40 object-cover rounded-full border-4 border-blue-200"
        />
        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-semibold text-lime-600">{DoctorsDetails?.name}</h2>
          <p className="text-gray-600">{DoctorsDetails?.cartegory.Name}</p>
          <p>
                <span className="font-semibold text-lime-600">About:</span>{" "}
                <span className="text-black italic">{DoctorsDetails?.About}</span>
              </p>
        </div>
      </div>

      <div className="mt-6 border-t pt-4 space-y-2 text-gray-700">
        
        <p><strong>Phone:</strong> {DoctorsDetails?.number}</p>
        <p><strong>Experience:</strong> {DoctorsDetails?.year} years</p>
        <p><strong>Address:</strong> {DoctorsDetails?.address}</p>
      </div>

      <div className="mt-6 text-center">
        <Booking Doctor={DoctorsDetails}/>
        
      </div>

    </div>

  );
  
}
