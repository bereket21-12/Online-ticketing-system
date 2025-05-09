import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { VenueService } from './venue.service';
import { CreateVenueDto } from './dto/create-venue.dto';
import { ApiResponse } from '@nestjs/swagger';
import { VenueDto } from './dto/venue.dto';
import { Public } from 'src/auth/public.decorator';
import { UpdateVenueDto } from './dto/update-venue.dto';

@Controller('venue')
@ApiResponse({ type: VenueDto })
export class VenueController {
  constructor(private readonly venueService: VenueService) {}

  @Post()
  @Public()
  async create(@Body() createVenueDto: CreateVenueDto) {
    return this.venueService.create(createVenueDto);
  }

  @Get()
  @Public()
  async findAll() {
    return this.venueService.findAll();
  }

  @Get('search')
  @Public()
  @Public()
  async findAllByName(@Query('name') name: string) {
    return this.venueService.findAllByName(name);
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id') id: number) {
    return this.venueService.findOne(id);
  }

  @Get('name/:name')
  @Public()
  async findOneByName(@Param('name') name: string) {
    return this.venueService.findOneByName(name);
  }

  @Put(':id')
  @Public()
  @Public()
  async update(
    @Param('id') id: number,
    @Body() updateVenueDto: UpdateVenueDto,
  ) {
    return this.venueService.update(id, updateVenueDto);
  }

  @Delete(':id')
  @Public()
  async remove(@Param('id') id: string) {
    return this.venueService.remove(id);
  }

  @Get('address')
  @Public()
  async findByAddress(@Query('address') address: string) {
    return this.venueService.findByAddress(address);
  }

  @Get('capacity')
  @Public()
  async findByCapacity(@Query('capacity') capacity: number) {
    return this.venueService.findByCapacity(capacity);
  }
}
