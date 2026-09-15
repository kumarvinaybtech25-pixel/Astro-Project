import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class SendOtpDto {
  @IsNotEmpty({ message: 'Phone number or email is required' })
  @IsString()
  identifier: string; // e.g. "+919876543210" or "user@astroseva.com"
}
