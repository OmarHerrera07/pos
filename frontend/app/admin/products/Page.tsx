import ProductsTable from '@/components/products/ProductsTable';
import Heading from '@/components/ui/Heading'
import Pagination from '@/components/ui/Pagination';
import { ProductsResponseSchema } from '@/src/schemas';
import { isValidPage } from '@/src/utils';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React from 'react'


const getProducts = async (take: number, skip: number) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/products?take=${take}&skip=${skip}`;
  const res = await fetch(url);
  const json = await res.json();
  const products = ProductsResponseSchema.parse(json);
  return products;
}

type SearchParams = Promise<{ page: string }>

export default async function PtoductsPage({ searchParams }: { searchParams: SearchParams }) {

  const { page } = await searchParams;

  if (!isValidPage(page)) redirect('/admin/products?page=1');

  const productsPerPage = 10;
  const skip = (Number(page) - 1) * productsPerPage;

  const { products, total } = await getProducts(productsPerPage, skip);

  const totalPages = Math.ceil(total / productsPerPage);

  if (Number(page) > totalPages) redirect(`/admin/products?page=${totalPages}`)
  return (
    <>
      <Link
        href="/admin/products/new"
        className='rounded bg-green-300 py-2 '
      >Nuevo producto</Link>
      <Heading>
        Administrar productos
      </Heading>
      <ProductsTable products={products} />
      <Pagination
        page={Number(page)}
        totalPages={totalPages}
        baseUrl="/admin/products"
      />
    </>
  )
}
