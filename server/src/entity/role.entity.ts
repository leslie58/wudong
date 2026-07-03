import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn,
} from 'typeorm';

@Entity('role')
export class Role {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 50, unique: true, comment: '角色名' })
  name: string;

  @Column({ type: 'varchar', length: 50, unique: true, comment: '角色编码' })
  code: string;

  @Column({ type: 'json', comment: '权限列表 ["user:read","user:write",...]' })
  permissions: string[];

  @Column({ type: 'varchar', length: 200, nullable: true, comment: '描述' })
  description: string;

  @Column({ type: 'tinyint', default: 0, comment: '系统内置角色不可删除' })
  is_system: number;

  @Column({ type: 'tinyint', default: 1, comment: '1正常 0禁用' })
  status: number;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}
