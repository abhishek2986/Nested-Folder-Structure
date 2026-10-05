import {
  Column,
  Entity,
  JoinColumn,
  PrimaryGeneratedColumn,
  ManyToOne,
} from 'typeorm';
import { Role } from '../../role/entities/role.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstname: string;

  @Column()
  lastname: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ name: 'roleid' })
  roleid: number;

  @ManyToOne(() => Role, (r) => r.users,{ onDelete: 'CASCADE' })
  @JoinColumn({ name: 'roleid' })
  role: Role;
}
