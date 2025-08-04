"use client"
import { useEffect, useState } from "react"
import Hero from "./_Components/Hero"
import { Sear } from "./_Components/Sear"
import Api from "./_utils/Api"
import Doctors from "./_Components/Doctors"

export default function Home() {
  const [DoctorsList , setDoctorsList] = useState([])
  useEffect(()=>{
    getDoctorsList()
  },[])
   const getDoctorsList =()=>(
    Api.getDoctors().then(resp=>{
      setDoctorsList(resp.data.data)
    }
      
    )
   )



  return (
    
   <div>
    <Hero />
    <Sear />
    <Doctors DoctorsList={DoctorsList} />

   </div>
  )
}

