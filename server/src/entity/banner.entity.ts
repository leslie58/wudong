import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn,
} from 'typeorm';

@Entity('homepage_banner')
export class Banner {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 100, comment: '标题' })
  title: string;

  @Column({ type: 'varchar', length: 500, comment: '图片URL(OSS)' })
  image_url: string;

  @Column({
    type: 'enum',
    enum: ['none', 'product', 'restaurant', 'room', 'route', 'article', 'url'],
    default: 'none',
    comment: '跳转类型',
  })
  jump_type: string;

  @Column({ type: 'varchar', length: 500, nullable: true, comment: '跳转目标' })
  jump_target: string;

  @Column({ type: 'int', default: 0, comment: '排序' })
  sort_order: number;

  @Column({ type: 'varchar', length: 50, default: 'both', comment: '展示位置' })
  position: string;

  @Column({ type: 'tinyint', default: 1, comment: '1上架 0下架' })
  status: number;

  @Column({ type: 'datetime', nullable: true, comment: '开始时间' })
  start_time: Date;

  @Column({ type: 'datetime', nullable: true, comment: '结束时间' })
  end_time: Date;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}
