
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from './vehicle.entity';
import { CreateVehicleInput } from '../dto/create-vehicle.input';
import { UpdateVehicleInput } from '../dto/update-vehicle.input';

@Injectable()
export class VehicleService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehicleRepository: Repository<Vehicle>,
  ) {}
  // Create a new vehicle
  async create(data: Partial<Vehicle>): Promise<Vehicle> {
    const manufacturedDate = new Date(data.manufactured_date ?? '');

    // Validate manufactured date
    if (!data.manufactured_date || isNaN(manufacturedDate.getTime())) {
      console.warn('[VehicleService] Invalid manufactured_date:', data);
      throw new Error('Invalid or missing manufactured_date!');
    }

    // Calculate vehicle age
    const age = this.calculateAge(manufacturedDate);

    // Create vehicle entity
    const newVehicle = this.vehicleRepository.create({
      ...data,
      manufactured_date: manufacturedDate,
      ageOfVehicle: age,
    });

    // Save to database
    try {
      const savedVehicle = await this.vehicleRepository.save(newVehicle);
      console.log('[VehicleService] Vehicle saved:', savedVehicle);
      return savedVehicle;
    } catch (error) {
      console.error('[VehicleService] Error saving vehicle:', error);
      throw error;
    }
  }

  // Calculate age from manufactured date
  private calculateAge(date: Date): number {
    const currentYear = new Date().getFullYear();
    return currentYear - date.getFullYear();
  }

  // Get paginated list of vehicles
  async findAll(page: number): Promise<Vehicle[]> {
    const pageSize = 100;
    const offset = (page - 1) * pageSize;

    return this.vehicleRepository.find({
      order: { manufactured_date: 'ASC' },
      skip: offset,
      take: pageSize,
    });
  }

  // Search vehicles by model name
  async search(model: string): Promise<Vehicle[]> {
    return this.vehicleRepository
      .createQueryBuilder('vehicle')
      .where('vehicle.car_model ILIKE :model', { model: `${model}%` })
      .getMany();
  }

  // Update vehicle by ID
  async update(id: number, input: UpdateVehicleInput): Promise<Vehicle> {
    const existingVehicle = await this.vehicleRepository.findOneBy({ id });

    if (!existingVehicle) {
      throw new Error('Vehicle not found');
    }

    const updatedVehicle = {
      ...existingVehicle,
      ...input,
    };

    // Recalculate age if manufactured_date is updated
    if (input.manufactured_date) {
      updatedVehicle.ageOfVehicle = this.calculateAge(
        new Date(input.manufactured_date),
      );
    }

    return this.vehicleRepository.save(updatedVehicle);
  }

  // Delete vehicle by ID
  async delete(id: number): Promise<boolean> {
    const result = await this.vehicleRepository.delete(id);
    return !!result.affected && result.affected > 0;
  }
}
