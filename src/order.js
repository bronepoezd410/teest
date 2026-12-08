import {isPaymentOverdue} from './payment.js';
export const ORDER_STATUSES=['queued','assembled','shipped','completed','cancelled'];
export class Order {
  constructor({id,customerEmail,deliveryAddress,invoiceAddress,paymentMethod,configuration,createdAt=new Date()}) {
    if(!id) throw new TypeError('Не указан номер заказа');
    if(!Order.isValidEmail(customerEmail)) throw new TypeError('Некорректный email клиента');
    if(!deliveryAddress?.trim()) throw new TypeError('Не указан адрес доставки');
    if(!invoiceAddress?.trim()) throw new TypeError('Не указан адрес выставления счёта');
    if(!['cash','bank_transfer'].includes(paymentMethod)) throw new RangeError('Недопустимый способ оплаты');
    if(!configuration||!Number.isFinite(configuration.total)||configuration.total<0) throw new TypeError('Некорректная конфигурация заказа');
    if(!(createdAt instanceof Date)||Number.isNaN(createdAt.getTime())) throw new TypeError('Некорректная дата создания заказа');
    Object.assign(this,{id,customerEmail,deliveryAddress,invoiceAddress,paymentMethod,configuration,total:configuration.total,createdAt:new Date(createdAt),status:'queued',paid:false,invoiceIssued:false});
  }
  static isValidEmail(email){return typeof email==='string'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);}
  markPaid(){if(this.status==='cancelled') throw new Error('Нельзя оплатить отменённый заказ'); this.paid=true; return this;}
  updateStatus(next) {
    const allowed={queued:['assembled','cancelled'],assembled:['shipped','cancelled'],shipped:['completed'],completed:[],cancelled:[]};
    if(!ORDER_STATUSES.includes(next)) throw new RangeError('Неизвестный статус заказа');
    if(!allowed[this.status].includes(next)) throw new Error(`Недопустимый переход статуса: ${this.status} -> ${next}`);
    if(next==='assembled'&&!this.paid&&this.paymentMethod==='bank_transfer') throw new Error('Заказ нельзя передать на сборку до оплаты');
    this.status=next; if(next==='assembled') this.invoiceIssued=true; return this;
  }
  cancelIfPaymentOverdue(date=new Date()){if(isPaymentOverdue(this,date)&&this.status==='queued'){this.status='cancelled';return true;}return false;}
}
