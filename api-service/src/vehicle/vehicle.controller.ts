import { Controller, Get, Query } from '@nestjs/common';
import { VehicleService } from './vehicle.service';

@Controller('vehicles')
export class VehicleController {
  constructor(private readonly service: VehicleService) {}

  @Get()
  async findAll(@Query('page') page = 1) {
    return this.service.findAll(Number(page));
  }
}
