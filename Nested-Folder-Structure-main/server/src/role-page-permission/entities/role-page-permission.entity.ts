import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Role } from '../../role/entities/role.entity';
import { Page } from '../../page/entities/page.entity';
import { Permission } from '../../permission/entities/permission.entity';
@Entity()
export class RolePagePermission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  rid: number;

  @Column()
  pageid: number;

  @Column()
  pid: number;

  @ManyToOne(() => Role, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'rid' })
  role: Role;

  @ManyToOne(() => Page, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'pageid' })
  page: Page;

  @ManyToOne(() => Permission, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'pid' })
  permission: Permission;
}
