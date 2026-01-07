"use client"
import { BreadCrumbItem } from '@/components/bread-crumb-item'
import TableAddForm from '@/components/Form/TableAddForm'
import { DataTable } from '@/lib/MongoData/DataTable'
import { columns } from '@/lib/MongoData/OutcomeColunm'
import React, { useState } from 'react'

const page = ({params}:{params:{menuId:string}}) => {
  const [collections,setCollections]= useState([]);
  const id = params.menuId
  
  
  return (
    <div>
        <BreadCrumbItem />
        <TableAddForm/>
        <DataTable columns={columns} data={collections} searchKey="shop" />
      
    </div>
  )
}

export default page

