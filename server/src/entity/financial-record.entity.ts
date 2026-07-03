import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Index,
} from 'typeorm';

@Entity('financial_record')
@Index('idx_merchant_status', ['merchant_id', 'settlement_status'])
@Index('idx_expected_settle', ['expected_settle_date'])
export class FinancialRecord {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ type: 'bigint', unsigned: true, comment: '订单ID' })
  order_id: number;

  @Column({ type: 'int', unsigned: true, comment: '商家ID' })
  merchant_id: number;

  @Column({ type: 'varchar', length: 50, comment: '业务模块' })
  module: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, comment: '订单金额' })
  order_amount: number;

  @Column({ type: 'decimal', precision: 5, scale: 4, comment: '抽佣比例' })
  commission_rate: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, comment: '平台抽佣' })
  commission_amount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, comment: '商家收入' })
  merchant_income: number;

  @Column({ type: 'tinyint', default: 0, comment: '0待结算 1已结算' })
  settlement_status: number;

  @Column({ type: 'varchar', length: 20, comment: '结算周期 T+7/T+15' })
  settlement_cycle: string;

  @Column({ type: 'date', nullable: true, comment: '预计结算日期' })
  expected_settle_date: string;

  @Column({ type: 'datetime', nullable: true, comment: '实际结算时间' })
  settled_at: Date;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}
