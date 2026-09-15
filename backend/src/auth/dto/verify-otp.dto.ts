import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';
import { RoleEnum } from '../../roles/enums/role.enum';

export class VerifyOtpDto {
  @IsNotEmpty({ message: 'Identifier is required' })
  @IsString()
  identifier: string;

  @IsNotEmpty({ message: 'OTP is required' })
  @IsString()
  @Length(6, 6, { message: 'OTP must be 6 digits' })
  otp: string;

  @IsOptional()
  @IsString()
  fullName?: string;

  @IsOptional()
  role?: RoleEnum;
}
