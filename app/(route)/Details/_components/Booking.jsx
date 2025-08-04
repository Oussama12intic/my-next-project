"use client"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import Api from "@/app/_utils/Api"
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs"
import { toast } from "sonner"

export default function BookingComponent({Doctor}) {
  const [date, setDate] = useState(new Date())
  const [selectedTime, setSelectedTime] = useState(null)

  const availableTimes = [
    "08:00 AM", "08:30 AM", "09:00 AM", "09:30 AM",
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
    "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM"
  ]

  const { user } = useKindeBrowserClient()

 const handleBooking = () => {
    
  if (!user) return alert("You must be logged in to book.")

  const Data = {
    data:{
    userName: `${user.given_name} ${user.family_name}`,
    Email: user.email,
    Date: date.toISOString().split("T")[0],
    Time: selectedTime,
    doctor: Doctor.id
    }
    
  }

  Api.setAppiontment(Data)
    .then((resp) => {
        
      if (resp && resp.data) {
        toast("Appointment booked successfully.")
      } else {
        console.log(Data)
        toast("Error while booking appointment.")
      }
    })
    .catch((err) => {
      toast("Booking failed. Please try again.")
    })
}


  return (
    <div>
      <Dialog>
        <DialogTrigger>
          <button className="mt-4 bg-lime-500 text-white text-sm px-5 py-2 rounded-full cursor-pointer shadow hover:bg-lime-600 transition-all ease-in-out">
            Book Appointment
          </button>
        </DialogTrigger>

        <DialogContent className="max-w-2xl max-h-screen overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">Choose a Date & Time</DialogTitle>
          </DialogHeader>

          <div className="flex flex-col md:flex-row gap-6 pt-4">
            <div>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(date) => date < new Date()}
                className="rounded-md border"
              />
            </div>

            <div className="flex-1">
              <h3 className="mb-2 text-sm font-semibold">Available Times</h3>
              <div className="grid grid-cols-2 gap-2">
                {availableTimes.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 text-end">
            <Button
              disabled={!date || !selectedTime}
              onClick={handleBooking}
            >
              Confirm Booking
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}


