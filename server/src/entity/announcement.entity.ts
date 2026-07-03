import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn,
} from 'typeorm';

@Entity('platform_announcement')
export class Announcement {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 200, comment: '标题' })
  title: string;

  @Column({ type: 'text', comment: '内容(富文本)' })
  content: string;

  @Column({ type: 'tinyint', default: 0, comment: '优先级 0普通 1重要 2紧急' })
  priority: number;

  @Column({ type: 'tinyint', default: 0, comment: '是否已推送通知' })
  is_pushed: number;

  @Column({ type: 'tinyint', default: 1, comment: '1已发布 0草稿' })
  status: number;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: '发布人ID' })
  publisher_id: number;

  @Column({ type: 'datetime', nullable: true, comment: '发布时间' })
  published_at: Date;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}
