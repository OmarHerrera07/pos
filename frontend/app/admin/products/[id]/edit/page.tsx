import EditProductForm from '@/components/products/EditProductForm'
import ProductForm from '@/components/products/ProductForm'
import Heading from '@/components/ui/Heading'
import { ProductSchema } from '@/src/schemas'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'


const getProduct = async (id: string) => {
    const url = `${process.env.API_URL}/products/${id}`
    const req = fetch(url);

    const json = (await req).json();

    if (!(await req).ok) {
        notFound()
    }

    const product = ProductSchema.parse(json);
    return product;

}

type Params = Promise<{ id: string }>


export default async function EditProductPage({ params }: { params: Params }) {

    const { id } = await params;
    const product = await getProduct(id);
    return (
        <>
            <Link
                href="/admin/products?page=1"
                className='rounded bg-green-300 py-2 '
            >Volver</Link>

            <Heading>
                Editar Producto: { product.name }
            </Heading>

            <EditProductForm>
                <ProductForm
                product={product}
                />
            </EditProductForm>
        </>
    )
}
