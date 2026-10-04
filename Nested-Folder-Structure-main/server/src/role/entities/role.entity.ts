import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../../user/entities/user.entity';

@Entity()
export class Role {
  @PrimaryGeneratedColumn()
  rid: number;

  @Column()
  role_Name: string;

  @OneToMany(() => User, (user) => user.role)
  users: User[];
}
