import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn,
} from 'typeorm';

@Entity('system_config')
export class SystemConfig {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 100, unique: true, comment: '配置键' })
  config_key: string;

  @Column({ type: 'text', comment: '配置值(JSON)' })
  config_value: string;

  @Column({ type: 'varchar', length: 50, comment: '分组 commission/shipping/payment/sms/sensitive' })
  group_name: string;

  @Column({ type: 'varchar', length: 200, nullable: true, comment: '描述' })
  description: string;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: '更新人ID' })
  updated_by: number;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}
