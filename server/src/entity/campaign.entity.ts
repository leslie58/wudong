import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn,
} from 'typeorm';

@Entity('activity_banner')
export class Campaign {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 100, comment: '标题' })
  title: string;

  @Column({ type: 'varchar', length: 500, comment: '图片URL' })
  image_url: string;

  @Column({ type: 'varchar', length: 500, nullable: true, comment: '跳转链接' })
  jump_link: string;

  @Column({ type: 'datetime', comment: '开始时间' })
  start_time: Date;

  @Column({ type: 'datetime', comment: '结束时间' })
  end_time: Date;

  @Column({ type: 'int', default: 0, comment: '排序' })
  sort_order: number;

  @Column({ type: 'tinyint', default: 1, comment: '1正常 0禁用' })
  status: number;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}
