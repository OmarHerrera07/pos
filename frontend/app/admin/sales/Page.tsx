import TransactionFilter from '@/components/transactions/TransactionFilter'
import Heading from '@/components/ui/Heading'
import { getSalesByDate } from '@/src/api';
import { QueryClient, dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { format } from 'date-fns';
import React from 'react'

export default async function SalesPage() {

  const queryClient = new QueryClient();
  const today = new Date ();
  const formatteDate = format(today?.toString() || new Date(),'yyyy-MM-dd');
  await queryClient.prefetchQuery({
    queryKey: ['sales', formatteDate],
    queryFn: () =>  getSalesByDate(formatteDate)
  })
  return (
    <>
      <Heading>
        Ventas
      </Heading>
      <p className='text-lg'>En esta sección podras ver ;as rentas, utiliza el calendario para filtrar por fechas</p>
      <HydrationBoundary state={dehydrate(queryClient)}>
      <TransactionFilter/>
      </HydrationBoundary>
    </>
  )
}
