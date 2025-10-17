'use client'

import { useActionState, useEffect } from "react"
import ProductForm from "./ProductForm"
import { addProduct } from "@/actions/add-product-action"
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function AddProductForm({ children }: { children?: React.ReactNode }) {

  const route = useRouter();
  const [state, dispatch] = useActionState(addProduct, {
    errors: [],
    success: ''
  });

  useEffect(()=>{
    if(state.errors){
      state.errors.forEach(error =>  toast.error(error))
    }

    if(state.success){
      toast.success(state.success)
      route.push('/admin/productos')
    }
  },[state])


  return (
    <form action={dispatch} className="space-y-5">
      {children}
      <input type="submit" className="rounded bg-green-400 font-bold py-2 w-full cursor-pointer"
        value={'Agregar producto'}
      />
    </form>
  )
}
