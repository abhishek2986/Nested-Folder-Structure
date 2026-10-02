import { Column, Entity, JoinColumn, PrimaryGeneratedColumn } from "typeorm";
import { ManyToOne } from "typeorm/browser";
import { Role } from "../../role/entities/role.entity";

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

  @Column({name:"roleid"})
  roleid:number
  
  @ManyToOne(()=>Role,(r)=>r.users)
  @JoinColumn({name:"roleid"})
  role:Role
}
