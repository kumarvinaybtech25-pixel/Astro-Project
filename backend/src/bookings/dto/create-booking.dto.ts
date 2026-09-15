import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateBookingDto {
  @IsNotEmpty({ message: 'Pooja ID is required' })
  @IsUUID('all', { message: 'Invalid Pooja ID' })
  poojaId: string;

  @IsOptional()
  @IsString()
  pujariId?: string;

  @IsOptional()
  @IsString()
  pujariName?: string;

  @IsNotEmpty({ message: 'Date is required' })
  @IsString()
  bookingDate: string; // YYYY-MM-DD

  @IsNotEmpty({ message: 'Time is required' })
  @IsString()
  bookingTime: string;

  @IsNotEmpty({ message: 'Full name is required' })
  @IsString()
  fullName: string;

  @IsNotEmpty({ message: 'Phone number is required' })
  @IsString()
  phone: string;

  @IsOptional()
  @IsString()
  alternatePhone?: string;

  @IsNotEmpty({ message: 'Address is required' })
  @IsString()
  addressLine: string;

  @IsNotEmpty({ message: 'City is required' })
  @IsString()
  city: string;

  @IsNotEmpty({ message: 'State is required' })
  @IsString()
  state: string;

  @IsNotEmpty({ message: 'Pincode is required' })
  @IsString()
  pincode: string;

  @IsOptional()
  @IsString()
  specialInstructions?: string;
}
