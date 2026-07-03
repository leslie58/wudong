import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index,
} from 'typeorm';

@Entity('operation_log')
@Index('idx_operator', ['operator_id', 'operator_type'])
@Index('idx_created', ['created_at'])
export class OperationLog {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ type: 'int', unsigned: true, comment: '操作人ID' })
  operator_id: number;

  @Column({ type: 'varchar', length: 20, comment: '操作人类型 admin/merchant' })
  operator_type: string;

  @Column({ type: 'varchar', length: 50, comment: '操作模块' })
  module: string;

  @Column({ type: 'varchar', length: 50, comment: '操作类型' })
  action_type: string;

  @Column({ type: 'varchar', length: 50, comment: '操作对象类型' })
  target_type: string;

  @Column({ type: 'varchar', length: 100, comment: '操作对象ID' })
  target_id: string;

  @Column({ type: 'json', nullable: true, comment: '操作详情' })
  detail: object;

  @Column({ type: 'varchar', length: 50, comment: 'IP地址' })
  ip: string;

  @Column({ type: 'varchar', length: 500, nullable: true, comment: 'User Agent' })
  user_agent: string;

  @CreateDateColumn({ comment: '操作时间(不可修改)' })
  created_at: Date;
  // 注意：此表无updated_at，日志不可修改(R11-02)
}
