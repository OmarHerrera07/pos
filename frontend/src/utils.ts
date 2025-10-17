export const formatCurrency = ( amount : number ) => {
    return new Intl.NumberFormat('es-US', {
        style: 'currency',
        currency: 'USD',
    }).format( amount );
}

export const isValidPage = (value: string) => {
    const page = Number(value);
    return !isNaN(page) && page > 0 && Number.isInteger(page)
}

export const getImagePath = (image: string) => {
    const cloudyinaryBaseUrl = 'https://res.cloudinary.com';
    if(image.startsWith(cloudyinaryBaseUrl)){
        return image;
    }
    return  `${process.env.API_URL ? process.env.API_URL: process.env.NEXT_PUBLIC_API_URL}/img/${image}`
} 

export const IsAvailable = (inventory: number) => inventory > 0