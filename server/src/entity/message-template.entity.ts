import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn,
} from 'typeorm';

@Entity('message_template')
export class MessageTemplate {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 50, unique: true, comment: '模板编码' })
  code: string;

  @Column({ type: 'varchar', length: 100, comment: '模板名称' })
  name: string;

  @Column({ type: 'varchar', length: 50, default: 'in_app', comment: '渠道' })
  channel: string;

  @Column({ type: 'text', comment: '内容模板(含{{var}}占位)' })
  content_template: string;

  @Column({ type: 'json', nullable: true, comment: '变量定义' })
  variables: object;

  @Column({ type: 'tinyint', default: 1, comment: '1正常 0禁用' })
  status: number;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}
