
import { BreadCrumbItem } from '@/components/bread-crumb-item'
import { menuColumns } from '@/components/menu/MenuColunm'
import { DataTable } from '@/components/table/Datatable'
import { getMenus } from '@/lib/getuserData'

const page = async() => {
    const menus = await getMenus()
  return (
    <div>
     <BreadCrumbItem/>
     <DataTable columns={menuColumns} data={menus} search="barcode" />
    </div>
  )
}

export default page

