import React from 'react'
import { CategoryListSearch } from './_components/CategoryListSearch'
export default function layout({children}) {
  return (
    <div>
      <div>
       <CategoryListSearch />
      </div>
      
     {children}


    </div>
  )
}
