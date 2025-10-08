import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards,
  Query,
} from '@nestjs/common';
import { CustomerService } from './customer.service';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { ApiTags, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/admin/roles.guard';
import { Roles } from 'src/admin/roles.decorator';

@ApiTags('Customer')
@Controller('customers')
@ApiBearerAuth('access-token') // Menerapkan autentikasi JWT di tingkat controller
@UseGuards(AuthGuard('jwt'), RolesGuard) // Menerapkan guard JWT dan RolesGuard di tingkat controller
@Roles('admin') // Menerapkan peran admin untuk semua endpoint di controller ini
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Get()
  findAll() {
    return this.customerService.findAll();
  }

  @Get('search')
  @ApiQuery({
    name: 'nama',
    required: true,
    type: String,
    description: 'Cari pelanggan berdasarkan nama',
  })
  findCustomersByName(@Query('nama') nama: string) {
    return this.customerService.findCustomersByName(nama);
  }

  @Get(':customerId')
  findOne(@Param('customerId', ParseIntPipe) customerId: number) {
    return this.customerService.findOne(customerId);
  }

  @Patch(':customerId')
  update(
    @Param('customerId', ParseIntPipe) customerId: number,
    @Body() updateCustomerDto: UpdateCustomerDto,
  ) {
    return this.customerService.update(customerId, updateCustomerDto);
  }

  @Delete(':customerId')
  remove(@Param('customerId', ParseIntPipe) customerId: number) {
    return this.customerService.remove(customerId);
  }
}
