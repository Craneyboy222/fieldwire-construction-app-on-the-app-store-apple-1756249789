import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  date: Date;

  @ManyToOne(() => User, user => user.orders)
  user: User;

  @OneToMany(() => Product, product => product.order)
  products: Product[];

  @Column('decimal')
  total: number;
}
