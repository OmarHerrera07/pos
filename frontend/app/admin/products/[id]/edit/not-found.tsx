import Heading from '@/components/ui/Heading'
import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <div className='text-center'>
        <Heading>
            Producto no econtrado
        </Heading>
        <p>Tal vez quieres volver a <Link href={'/admin'}>Productos</Link></p>
    </div>
  )
}
