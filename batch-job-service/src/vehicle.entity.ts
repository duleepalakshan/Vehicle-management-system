import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { ObjectType, Field } from '@nestjs/graphql'; // Import GraphQL decorators

@Entity('vehicle')
@ObjectType() // Add this for GraphQL
export class Vehicle {
  @PrimaryGeneratedColumn()
  @Field() // Map to GraphQL field
  id!: number;

  @Column()
  @Field()
  first_name!: string;

  @Column()
  @Field()
  last_name!: string;

  @Column()
  @Field()
  email!: string;

  @Column()
  @Field()
  car_make!: string;

  @Column()
  @Field()
  car_model!: string;

  @Column()
  @Field()
  vin!: string;

  @Column()
  @Field()
  manufactured_date!: Date;

  @Column({ name: 'ageOfVehicle' })
  @Field
  ({ name: 'ageOfVehicle' }) // Match the property name
  ageOfVehicle!: number;
}