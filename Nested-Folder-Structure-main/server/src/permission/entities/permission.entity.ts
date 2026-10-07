import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { RolePagePermission } from '../../role-page-permission/entities/role-page-permission.entity';

@Entity()
export class Permission {
  @PrimaryGeneratedColumn()
  pid: number;

  @Column()
  ptype: string;

  @OneToMany(
    () => RolePagePermission,
    (rolePagePermission) => rolePagePermission.permission,
  )
  rolePagePermission: RolePagePermission[];
}
