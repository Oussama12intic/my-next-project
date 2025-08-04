import React from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Toaster } from '@/components/ui/sonner'
import { Button } from '@/components/ui/button'
import Api from '@/app/_utils/Api'
import { toast } from 'sonner'
export default function AlertDelete({ booking, OnDelete }) {
  const DeleteThis=()=>{
    Api.DeleteBooking(booking.documentId).then((resp)=>{
      if(resp){
        toast("Delete Secssefuly")
        OnDelete();
      }else{
        toast("Erreur")
      }
    }
    )


  }
  
  return (
    <div>
      <AlertDialog>
  <AlertDialogTrigger><Button>Delete</Button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        Are you sure you want to delete this booking?
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction onClick={()=>DeleteThis()}>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
    </div>
  )
}

