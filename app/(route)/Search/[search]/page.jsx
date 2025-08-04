"use client"
import { useState , useEffect } from "react";
import Doctors from "@/app/_Components/Doctors";


import Api from "@/app/_utils/Api";
export default function page({params}) {
  const [DoctorsList, SetDoctorsList] = useState([]);
  
    useEffect(() => {
      console.log(params.search)
      getDoctorsList();
    }, []);
  
    const getDoctorsList = () => {
      Api.getDoctorsSearch(params.search)
        .then((resp) => {
          SetDoctorsList(resp.data.data);
          console.log(resp.data.data);
        })
        .catch((err) => {
          console.error("Error fetching categories:", err);
        });
    };
  

  return (
    <div>
      <Doctors DoctorsList={DoctorsList} title={params.search} />
    </div>
  )
}
