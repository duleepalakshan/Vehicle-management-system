import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from './vehicle.entity';

@Injectable()
export class VehicleService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehicleRepository: Repository<Vehicle>,
  ) {}
async create(data: Partial<Vehicle>): Promise<Vehicle> {
  try {
    if (!data.manufactured_date) {
      throw new Error('[VehicleService] manufactured_date is missing!');
    }

    const age = this.calculateAge(data.manufactured_date);
    const vehicle = this.vehicleRepository.create({
      ...data,
      ageOfVehicle: age,
    });
    return await this.vehicleRepository.save(vehicle);
  } catch (error) {
    console.error('[VehicleService] DB insert error:', error);
    throw error;
  }
}

  private calculateAge(date: Date): number {
    const now = new Date();
    const manufactured = new Date(date);
    return now.getFullYear() - manufactured.getFullYear();
  }
}
