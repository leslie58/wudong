import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn,
} from 'typeorm';

@Entity('merchant_application')
export class MerchantApplication {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'int', unsigned: true, comment: '申请人用户ID' })
  user_id: number;

  @Column({ type: 'varchar', length: 100, comment: '店铺名称' })
  shop_name: string;

  @Column({ type: 'varchar', length: 50, comment: '业务模块' })
  module: string;

  @Column({ type: 'varchar', length: 50, comment: '联系人' })
  contact_name: string;

  @Column({ type: 'varchar', length: 20, comment: '联系电话' })
  contact_phone: string;

  @Column({ type: 'varchar', length: 500, comment: '营业执照URL' })
  business_license_url: string;

  @Column({ type: 'varchar', length: 500, comment: '身份证正面URL' })
  id_card_front_url: string;

  @Column({ type: 'varchar', length: 500, comment: '身份证反面URL' })
  id_card_back_url: string;

  @Column({ type: 'json', nullable: true, comment: '补充材料URL列表' })
  supplementary_materials: string[];

  @Column({ type: 'varchar', length: 20, default: 'pending', comment: '审核状态: pending/approved/rejected' })
  status: string;

  @Column({ type: 'varchar', length: 500, nullable: true, comment: '驳回原因' })
  reject_reason: string;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: '审核人ID' })
  reviewer_id: number;

  @Column({ type: 'datetime', nullable: true, comment: '审核时间' })
  reviewed_at: Date;

  @Column({ type: 'int', default: 0, comment: '提醒次数(R11-03)' })
  remind_count: number;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}
