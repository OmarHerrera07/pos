'use client'

import { useActionState, useEffect } from "react"
import { toast } from "react-toastify";
import { useParams, useRouter } from "next/navigation";
import { updateProduct } from "@/actions/update-product-action";


export default async function EditProductForm({ children }: { children?: React.ReactNode }) {

  const route = useRouter();
  const {id} = useParams<{id: string}>();
  const updateProductWithId = updateProduct.bind(null,+id)
  const [state, dispatch] = useActionState(updateProductWithId, {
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
        value={'Guardar producto'}
      />
    </form>
  )
}
