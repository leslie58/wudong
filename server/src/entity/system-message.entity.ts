import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index,
} from 'typeorm';

@Entity('system_message')
@Index('idx_user_read', ['user_id', 'is_read'])
export class SystemMessage {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: '接收用户ID(NULL=群发)' })
  user_id: number;

  @Column({
    type: 'enum',
    enum: ['system', 'order', 'refund', 'interaction', 'settlement'],
    comment: '消息类型',
  })
  message_type: string;

  @Column({ type: 'varchar', length: 200, comment: '标题' })
  title: string;

  @Column({ type: 'text', comment: '内容' })
  content: string;

  @Column({ type: 'tinyint', default: 0, comment: '已读状态' })
  is_read: number;

  @Column({ type: 'datetime', nullable: true, comment: '阅读时间' })
  read_at: Date;

  @Column({ type: 'varchar', length: 200, nullable: true, comment: '关联实体ID' })
  related_id: string;

  @Column({ type: 'varchar', length: 50, default: 'in_app', comment: '发送渠道' })
  send_channel: string;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;
}
