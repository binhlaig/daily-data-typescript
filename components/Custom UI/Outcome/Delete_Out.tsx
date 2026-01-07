
import DialogWrapper from '@/components/Form/DialogWrapper';
import { Button } from '@/components/ui/button';
import { LoaderCircle } from 'lucide-react';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { MdDeleteForever, MdDeleteSweep } from 'react-icons/md';


const Delete_Out = ({ id }: { id: string }) => {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const onDelete = async () => {
        try {
          setLoading(true);
          const res = await fetch(`/api/outcome/${id}`, {
            method: "DELETE",
          });
          if (res.ok) {
            setTimeout(() => {
              window.location.reload();
            });    
            setLoading(false);
            setOpen(false);
            toast.success("Out Data deleted");
          }
        } catch (err) {
          setLoading(true);
          console.log(err);
          toast.error("Something went worng!");
        }

    };
   


    return (
        <DialogWrapper
            isBtn={false}
            title="Delete Daily Data Out"
            icon={MdDeleteSweep}
            open={open}
            setOpen={() => setOpen(!open)}
        >
            <div className=" bg-white p-4 rounded-md shadow-md flex flex-wrap gap-2 dark:bg-black">
                <p className="text-red-700 font-bold"> Are you absolutely sure?</p>

                <span className="text-slate-800">
                    This Id <span className="text-red-700">"{id} "</span> will be permanently deleted.
                </span>

                <Button onClick={onDelete}  className="bg-red-600 left-3 mt-2 hover:bg-red-300 hover:text-slate-500 hover:border ">
                    {loading ? (
                        <>
                            <LoaderCircle size={20} className="animate-spin" /> &nbsp;
                            Loading...
                        </>
                    ) : (
                        "Delete"
                    )}

                </Button>

            </div>
        </DialogWrapper>
    )
}

export default Delete_Out
