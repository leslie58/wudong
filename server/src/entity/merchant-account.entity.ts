import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn,
} from 'typeorm';

@Entity('merchant_account')
export class MerchantAccount {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'int', unsigned: true, comment: '关联统一用户ID' })
  user_id: number;

  @Column({ type: 'varchar', length: 50, unique: true, comment: '登录用户名' })
  username: string;

  @Column({ type: 'varchar', length: 255, comment: 'bcrypt密码哈希' })
  password_hash: string;

  @Column({ type: 'varchar', length: 100, comment: '店铺名称' })
  shop_name: string;

  @Column({ type: 'varchar', length: 50, comment: '业务模块: clothing/food/lodging/travel' })
  module: string;

  @Column({ type: 'varchar', length: 50, comment: '联系人' })
  contact_name: string;

  @Column({ type: 'varchar', length: 20, comment: '联系电话' })
  contact_phone: string;

  @Column({ type: 'varchar', length: 500, nullable: true, comment: '营业执照URL' })
  business_license_url: string;

  @Column({ type: 'varchar', length: 20, default: 'pending', comment: '状态: active/disabled/pending' })
  status: string;

  @Column({ type: 'datetime', nullable: true, comment: '入驻时间' })
  settled_at: Date;

  @Column({ type: 'text', nullable: true, comment: '店铺描述' })
  description: string;

  @Column({ type: 'decimal', precision: 2, scale: 1, default: 5.0, comment: '评分' })
  rating: number;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}
