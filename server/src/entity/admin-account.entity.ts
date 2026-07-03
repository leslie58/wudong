import {
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn,
  ManyToOne, JoinColumn,
} from 'typeorm';
import { Role } from './role.entity';

@Entity('admin_account')
export class AdminAccount {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 50, unique: true, comment: '用户名' })
  username: string;

  @Column({ type: 'varchar', length: 255, comment: 'bcrypt密码哈希' })
  password_hash: string;

  @Column({ type: 'varchar', length: 50, comment: '真实姓名' })
  real_name: string;

  @Column({ type: 'varchar', length: 20, unique: true, comment: '绑定手机号' })
  phone: string;

  @Column({ type: 'varchar', length: 100, nullable: true, comment: '邮箱' })
  email: string;

  @Column({ type: 'varchar', length: 500, nullable: true, comment: '头像URL' })
  avatar_url: string;

  @ManyToOne(() => Role, { nullable: true })
  @JoinColumn({ name: 'role_id' })
  role: Role;

  @Column({ type: 'int', unsigned: true, nullable: true })
  role_id: number;

  @Column({ type: 'tinyint', default: 1, comment: '1正常 0禁用' })
  status: number;

  @Column({ type: 'tinyint', default: 0, comment: '超级管理员标识' })
  is_super_admin: number;

  @Column({ type: 'datetime', nullable: true, comment: '最后登录时间' })
  last_login_at: Date;

  @Column({ type: 'varchar', length: 50, nullable: true, comment: '最后登录IP' })
  last_login_ip: string;

  @Column({ type: 'int', default: 0, comment: '连续登录失败次数' })
  login_fail_count: number;

  @Column({ type: 'datetime', nullable: true, comment: '账号锁定截止时间' })
  locked_until: Date;

  @CreateDateColumn({ comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ comment: '更新时间' })
  updated_at: Date;
}
