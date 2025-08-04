"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Api from "../_utils/Api";
import Image from "next/image";
import Link from "next/link";

export function Sear() {
  const [Categories, SetCategories] = useState([]);

  useEffect(() => {
    getCategoryList();
  }, []);

  const getCategoryList = () => {
    Api.getCategory()
      .then((resp) => {
        SetCategories(resp.data.data);
        console.log(resp.data.data);
      })
      .catch((err) => {
        console.error("Error fetching categories:", err);
      });
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1 className="text-4xl font-bold mb-4">
        <span className="text-lime-600">Search</span> Category
      </h1>

      <div className="flex max-w-sm w-full gap-2">
        <Input type="text" placeholder="Enter category..." />
        <Button type="submit" variant="default">
          Search
        </Button>
      </div>

      {/* ✅ عرض الأيقونات */}
      <div className="mt-6 flex flex-wrap justify-center items-center gap-6">
        {Categories.map((cat, index) => (
          <Link key={index} href={`/Search/${cat.Name}`}>
            <div className="flex flex-col items-center w-24 p-4 bg-lime-200 rounded-2xl shadow-sm hover:scale-105 hover:shadow-md transition-all duration-300 cursor-pointer">
              {cat?.Icon?.[0]?.url && (
                <Image
                  src={`http://localhost:1337${cat.Icon[0].url}`}
                  width={60}
                  height={60}
                  alt="logo"
                  className="rounded-full object-cover"
                />
              )}
              <label className="text-center mt-2 text-sm font-medium text-gray-700">
                {cat.Name}
              </label>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}


