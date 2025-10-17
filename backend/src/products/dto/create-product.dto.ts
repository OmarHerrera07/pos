import { IsInt, IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateProductDto {


    @IsNotEmpty({ message: 'El nombre del prodcuto es obligatorio' })
    @IsString()
    name: string

    @IsNotEmpty({ message: 'La imagen del prodcuto es obligatorio' })
    image: string

    @IsNotEmpty({ message: 'El precio del prodcuto es obligatorio' })
    @IsNumber({ maxDecimalPlaces: 2 }, { message: 'Precio no valido' })
    price: number

    @IsNotEmpty({ message: 'Cantidad no valida' })
    @IsNumber({ maxDecimalPlaces: 0 }, { message: 'Cantidad no válido' })
    inventory: number
    
    @IsNotEmpty({ message: 'La categoría es obligatoria' })
    @IsInt({message: 'La vategoría no es válida'})
    categoryId: number

}
