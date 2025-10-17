import Link from 'next/link';
import React from 'react'

type PaginationProps = {
    page: number;
    totalPages: number;
    baseUrl: string;
}

export default function Pagination({ page, totalPages,baseUrl }: PaginationProps) {

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <nav className='flex justify-center py-10'>
            {page > 1 && (
                <Link
                    href={`${baseUrl}?page=${page - 1}`}
                    className='px-3 py-1 border hover:bg-blue-500 hover:text-white transition-colors'
                >
                    &laquo;
                </Link>
            )}

            {pages.map(p => (
                <Link
                    key={p}
                    href={`${baseUrl}?page=${p}`}
                    className={`
            px-3 py-1 border
            ${p === page ? 'bg-blue-500 text-white border-blue-500' : 'bg-white text-blue-500 border-blue-500'}
            hover:bg-blue-500 hover:text-white
            transition-colors
            `}
                >
                    {p}
                </Link>
            ))}
        </nav>
    )
}
