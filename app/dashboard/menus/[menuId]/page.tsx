import { getMenu } from '@/components/menu/action'
import Menu from '@/components/menu/menu'
import React from 'react'

const page = async ({params}:{params:{menuId:string}}) => {
  const id = params.menuId
  const item = await getMenu(id);
  return (
    <div className='flex justify-center items-center py-10'>
      <div className='max-w-[1200px] w-full'>
        {item && (
          <Menu
            id={item.id || ''}
            productname={item.productname || ''}
            barcode={item.barcode || ''}
            description={item.description || ''}
            producttype={item.producttype || ''}
            price={item.price || ''}
            img={item.img || null}
            createdAt={item.createdAt || new Date()}
            updatedAt={item.updatedAt || new Date()}
            userId={item.userId || ''}
          />
        )}
      </div>
    </div>
  )
      
}

export default page

