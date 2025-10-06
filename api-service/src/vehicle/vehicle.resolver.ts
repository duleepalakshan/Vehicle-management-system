//api-service/src/vehicle/vehicle.resolver.ts
import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { VehicleService } from './vehicle.service';
import { Vehicle } from './vehicle.entity';
import { CreateVehicleInput } from '../dto/create-vehicle.input';
import { UpdateVehicleInput } from '../dto/update-vehicle.input';

@Resolver(() => Vehicle)
export class VehicleResolver {
  constructor(private service: VehicleService) {}

  @Mutation(() => Vehicle)
  createVehicle(@Args('input') input: CreateVehicleInput) {
    return this.service.create(input);
  }

  @Query(() => [Vehicle], { name: 'vehicles' })
  findAll(
    @Args('page', { type: () => Int, nullable: true, defaultValue: 1 })
    page: number,
  ) {
    return this.service.findAll(page);
  }

  @Query(() => [Vehicle], { name: 'searchVehicles' })
  search(@Args('model') model: string) {
    return this.service.search(model);
  }

  @Mutation(() => Vehicle)
  updateVehicle(
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateVehicleInput,
  ) {
    return this.service.update(id, input);
  }

  @Mutation(() => Boolean)
  deleteVehicle(@Args('id', { type: () => Int }) id: number) {
    return this.service.delete(id);
  }
}











/*import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { VehicleService } from './vehicle.service';
import { Vehicle } from './vehicle.entity';
import { CreateVehicleInput } from '../dto/create-vehicle.input';
import { UpdateVehicleInput } from '../dto/update-vehicle.input';

@Resolver(() => Vehicle)
export class VehicleResolver {
  constructor(private service: VehicleService) {}

  @Mutation(() => Vehicle)
  createVehicle(@Args('input') input: CreateVehicleInput) {
    return this.service.create(input);
  }

  
@Query(() => [Vehicle], { name: 'vehicles' }) // Query Name 
findAll(@Args('page', { type: () => Int }) page: number) {
  return this.service.findAll(page);
}

@Query(() => [Vehicle], { name: 'searchVehicles' })
search(@Args('model') model: string) {
  return this.service.search(model);
}


@Mutation(() => Vehicle)
updateVehicle(
  @Args('id', { type: () => Int }) id: number,
  @Args('input') input: UpdateVehicleInput
) {
  return this.service.update(id, input);
}

@Mutation(() => Boolean)
deleteVehicle(@Args('id', { type: () => Int }) id: number) {
  return this.service.delete(id);
}

}*/
