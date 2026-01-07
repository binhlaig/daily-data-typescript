import { BreadCrumbItem } from "@/components/bread-crumb-item"
import { userColumns } from "@/components/table/AdminuserColumns"
import { DataTable } from "@/components/table/Datatable"
import { getUsers } from "@/lib/getuserData"

const page = async() => {
  const users = await getUsers(); 
  return (
    <div>
     <BreadCrumbItem/>
      <DataTable columns={userColumns} data={users} search="email" />
    </div>
  )
}

export default page
