"use client";
import React, { useState } from "react";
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
} from "@/components/ui/alert-dialog";
import { LoaderCircle, Trash } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { format } from "path";

interface DeleteProps {
  id: String;
}

const InDelete: React.FC<DeleteProps> = ({ id }) => {
  const [loading, setLoading] = useState(false);

  const onDelete = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/income/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setLoading(false);
        toast.success("Out Data deleted");
        setTimeout(() => {
          window.location.reload();
        });
        
      }
    } catch (err) {
      setLoading(true);
      console.log(err);
      toast.error("Something went worng!");
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button className="bg-red-700 text-white">
          <Trash className="h-4 w-4" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="bg-white text-slate-800">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-red-1">
            Are you absolutely sure? ${id}
          </AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            collection.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            className="bg-red-500 text-white"
            onClick={onDelete}
          >
             {loading ? (
                  <>
                    <LoaderCircle size={20} className="animate-spin" /> &nbsp;
                    Loading...
                  </>
                ) : (
                  "Delete"
                )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default InDelete;
