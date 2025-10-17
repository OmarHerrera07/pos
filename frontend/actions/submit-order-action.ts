"use server"

import { ErrorResponseSchema, OrderSchema, SuccesrResponseSchema } from "@/src/schemas"
import { revalidateTag } from "next/cache";
import { success } from 'zod';



export const submitOrder = async (data: unknown) => {

    const order = OrderSchema.parse(data);

    const url = `${process.env.API_URL}/transactions`
    const req = await fetch(url,{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(order)
    });

    const json = await req.json();
    if(!req.ok) {
        const errors = ErrorResponseSchema.parse(json);
        return {
            errors:errors.message.map( msg => msg ),
            sucess: ''
        }
    }

    const success = SuccesrResponseSchema.parse(json);
    revalidateTag('products-by-category');

    return {
        errors: [],
        success: success.message
    }

}