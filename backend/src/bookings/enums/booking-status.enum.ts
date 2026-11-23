export enum BookingStatus {
  PendingPayment = 'PendingPayment',
  Paid = 'Paid',
  PendingPujariConfirmation = 'PendingPujariConfirmation', // 0-20 Min: Preferred Pandit
  ReassignmentBroadcast = 'ReassignmentBroadcast', // 0-30 Min: Top 3 Geo-Matched Pandits
  ConciergeEscalation = 'ConciergeEscalation', // 0-15 Min: VIP Concierge Desk
  HoldReleased = 'HoldReleased', // If all 3 stages expire
  Confirmed = 'Confirmed',
  Assigned = 'Assigned',
  InProgress = 'InProgress',
  Completed = 'Completed',
  Cancelled = 'Cancelled',
  RefundPending = 'RefundPending',
  Refunded = 'Refunded',
  NoShow = 'NoShow',
}
