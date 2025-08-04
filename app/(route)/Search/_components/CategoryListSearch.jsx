"use client"
import { useState , useEffect } from "react"
import Api from "@/app/_utils/Api"
import Image from "next/image"
import Link from "next/link"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"

export function CategoryListSearch() {
    const [Categories, SetCategories] = useState([])
    
      useEffect(() => {
        getCategoryList()
      }, [])
    
      // ✅ دالة تجيب قائمة الفئات من الـ API
      const getCategoryList = () => {
        Api.getCategory()
          .then(resp => {
            SetCategories(resp.data.data)
            console.log(resp.data.data)
          })
          .catch(err => {
            console.error("Error fetching categories:", err)
          })
      }
  return (
    <Command className="rounded-lg border shadow-md md:min-w-[450px]">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
         {Categories.map((cat,index)=>
         <Link key={index} href={`/Search/${cat.Name}`}>
         <CommandItem key={index} className="cursor-pointer">
             {cat?.Icon?.[0]?.url && (
                          <Image
                            src={`http://localhost:1337${cat.Icon[0].url}`}
                            width={20}
                            height={20}
                            alt="logo"
                            className="rounded-full object-cover"
                          />
                        )}
            <span>{cat.Name}</span>
          </CommandItem>
          </Link>
        )}
          
          
        </CommandGroup>
        <CommandSeparator />
      </CommandList>
    </Command>
  )
}
