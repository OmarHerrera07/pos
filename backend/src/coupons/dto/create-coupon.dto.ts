import { IsDataURI, IsDateString, IsInt, IsNotEmpty, Max, Min } from "class-validator";

export class CreateCouponDto {

    @IsNotEmpty({message: 'El nombre del cupon es obligatorio'})
    name: string;

    @IsNotEmpty({message: 'El porcentaje del cupon es obligatorio'})
    @IsInt({message: 'El decuento debe ser entre 1 y 100'})
    @Max(100,{message: 'El descuento máximo es de 100'})
    @Min(1,{message: 'El decuento mínimo es de 1'})
    percentage: number;

    @IsNotEmpty({message: 'La fecha no puede ir vacía'})
    @IsDateString({},{message: 'La fecha debe tener un formato válido'})
    expirationDate: Date;
}
