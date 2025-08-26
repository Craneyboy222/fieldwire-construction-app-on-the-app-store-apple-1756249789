import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  message: string;

  @Column()
  date: Date;

  @ManyToOne(() => User, user => user.notifications)
  user: User;
}
