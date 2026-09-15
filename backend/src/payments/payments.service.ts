import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaymentTransaction } from './entities/payment-transaction.entity';
import { PaymentStatus } from './enums/payment-status.enum';

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  constructor(
    @InjectRepository(PaymentTransaction)
    private readonly paymentRepository: Repository<PaymentTransaction>,
  ) {}

  async createOrder(params: {
    userId: string;
    amount: number;
    bookingId?: string;
    consultationId?: string;
  }): Promise<{
    orderId: string;
    amount: number;
    currency: string;
    keyId: string;
  }> {
    const orderId = `order_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

    const transaction = this.paymentRepository.create({
      userId: params.userId,
      amount: params.amount,
      bookingId: params.bookingId || null,
      consultationId: params.consultationId || null,
      orderId,
      currency: 'INR',
      status: PaymentStatus.Created,
    });

    await this.paymentRepository.save(transaction);
    this.logger.log(`Created payment order ${orderId} for ₹${params.amount}`);

    return {
      orderId,
      amount: params.amount,
      currency: 'INR',
      keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_astroseva_mock',
    };
  }

  async verifyPayment(params: {
    orderId: string;
    paymentId: string;
    signature?: string;
  }): Promise<boolean> {
    const transaction = await this.paymentRepository.findOne({
      where: { orderId: params.orderId },
    });

    if (!transaction) {
      throw new BadRequestException('Payment order not found');
    }

    // In production with Razorpay:
    // const hmac = crypto.createHmac('sha256', secret);
    // hmac.update(params.orderId + '|' + params.paymentId);
    // const digest = hmac.digest('hex');
    // if (digest !== params.signature) throw new BadRequestException('Invalid signature');

    transaction.paymentId = params.paymentId;
    transaction.signature = params.signature || 'verified_dev_signature';
    transaction.status = PaymentStatus.Success;
    transaction.gatewayResponse = { verifiedAt: new Date().toISOString() };

    await this.paymentRepository.save(transaction);
    this.logger.log(`Payment confirmed for order ${params.orderId}`);
    return true;
  }

  async getTransactionByOrderId(orderId: string) {
    return this.paymentRepository.findOne({ where: { orderId } });
  }
}
