import { CreateCouponDto } from './dto/create-coupon.dto';
import { UpdateCouponDto } from './dto/update-coupon.dto';
import { Not, Repository } from 'typeorm';
import { Coupon } from './entities/coupon.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { ApplyCouponDto } from './dto/apply-coupon.dto';
import { endOfDay, isAfter } from 'date-fns';

@Injectable()
export class CouponsService {

  constructor(@InjectRepository(Coupon) private readonly couponRepository: Repository<Coupon>) {}
  create(createCouponDto: CreateCouponDto) {
    return this.couponRepository.save(createCouponDto);
  }

  findAll() {
    return this.couponRepository.find();
  }

  async findOne(id: number) {
    const couppon = await this.couponRepository.findOneBy({id});
    if(!couppon) {
      throw new NotFoundException(`Coupon #${id} no econtrado`);
    }
    return couppon;
  }

  async update(id: number, updateCouponDto: UpdateCouponDto) {
    const coupon = await this.findOne(id);
    Object.assign(coupon, updateCouponDto);
    return this.couponRepository.save(coupon);
  }

  async remove(id: number) {
    const coupon = await this.findOne(id);
    return this.couponRepository.remove(coupon);
  }

  async applyCoupon(coupon_name: string ) {
    const coupon = await this.couponRepository.findOneBy({name: coupon_name});
    if(!coupon) {
      throw new NotFoundException(`Cupón ${coupon_name} no encontrado`);
    }

    const currentDate = new Date();
    const expirationDate = endOfDay(coupon.expirationDate);

    if(isAfter(currentDate, expirationDate)) {
      throw new UnprocessableEntityException(`Cupón ${coupon_name} ha expirado`);
    }
    return {
      message: 'Cupón válido',
      ...coupon
    };
  }
}
