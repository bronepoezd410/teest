import {expect} from 'chai'; import {Order} from '../src/order.js';
const data=()=>({id:'ORD-1',customerEmail:'client@example.com',deliveryAddress:'Street 1',invoiceAddress:'Street 1',paymentMethod:'bank_transfer',configuration:{total:1200},createdAt:new Date('2026-12-07T12:00:00')});
describe('Order',()=>{
it('создаёт заказ со статусом очереди',()=>{const o=new Order(data());expect(o.status).equal('queued');expect(o.total).equal(1200);});
it('отклоняет некорректный email',()=>expect(()=>new Order({...data(),customerEmail:'bad'})).throw());
it('отклоняет пустой адрес доставки',()=>expect(()=>new Order({...data(),deliveryAddress:' '})).throw());
it('отклоняет неизвестный способ оплаты',()=>expect(()=>new Order({...data(),paymentMethod:'crypto'})).throw(RangeError));
it('отмечает заказ оплаченным',()=>{const o=new Order(data());o.markPaid();expect(o.paid).true;});
it('не разрешает сборку неоплаченного перевода',()=>expect(()=>new Order(data()).updateStatus('assembled')).throw());
it('разрешает сборку после оплаты',()=>{const o=new Order(data());o.markPaid().updateStatus('assembled');expect(o.invoiceIssued).true;});
it('запрещает пропуск статуса',()=>expect(()=>new Order(data()).updateStatus('shipped')).throw());
it('проходит полный цикл статусов',()=>{const o=new Order(data());o.markPaid().updateStatus('assembled').updateStatus('shipped').updateStatus('completed');expect(o.status).equal('completed');});
it('отменяет заказ после пяти банковских дней',()=>{const o=new Order(data());expect(o.cancelIfPaymentOverdue(new Date('2026-12-15T12:00:00'))).true;expect(o.status).equal('cancelled');});
it('не отменяет оплаченный заказ',()=>{const o=new Order(data());o.markPaid();expect(o.cancelIfPaymentOverdue(new Date('2026-12-20'))).false;});
it('запрещает оплату отменённого заказа',()=>{const o=new Order(data());o.status='cancelled';expect(()=>o.markPaid()).throw();});});
