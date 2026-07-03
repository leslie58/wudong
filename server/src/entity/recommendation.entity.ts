import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn,
} from 'typeorm';

@Entity('recommendation_slot')
export class Recommendation {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 100, comment: '推荐位名称' })
  slot_name: string;

  @Column({
    type: 'enum',
    enum: ['product', 'restaurant', 'room', 'route', 'article', 'topic'],
    comment: '内容类型',
  })
  content_type: string;

  @Column({ type: 'int', unsigned: true, comment: '关联内容ID' })
  content_id: number;

  @Column({ type: 'int', default: 0, comment: '排序' })
  sort_order: number;

  @Column({ type: 'varchar', length: 50, default: 'both', comment: '展示位置' })
  position: string;

  @Column({ type: 'tinyint', default: 1, comment: '1正常 0禁用' })
  status: number;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}
