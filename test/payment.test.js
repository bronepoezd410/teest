import {expect} from 'chai'; import {addBusinessDays,isPaymentOverdue} from '../src/payment.js';
describe('Payment rules',()=>{
it('считает пять рабочих дней с пропуском выходных',()=>expect(addBusinessDays(new Date('2026-12-07T12:00:00'),5).toISOString().slice(0,10)).equal('2026-12-14'));
it('пропускает субботу и воскресенье',()=>expect(addBusinessDays(new Date('2026-12-11T12:00:00'),1).getDay()).equal(1));
it('определяет просрочку перевода',()=>expect(isPaymentOverdue({paymentMethod:'bank_transfer',paid:false,createdAt:new Date('2026-12-07T12:00:00')},new Date('2026-12-15T12:00:00'))).equal(true));
it('не считает оплаченный заказ просроченным',()=>expect(isPaymentOverdue({paymentMethod:'bank_transfer',paid:true,createdAt:new Date('2026-12-01')},new Date('2026-12-20'))).equal(false));
it('не применяет срок к наличным',()=>expect(isPaymentOverdue({paymentMethod:'cash',paid:false,createdAt:new Date('2026-12-01')},new Date('2026-12-20'))).equal(false));
it('отклоняет отрицательное число дней',()=>expect(()=>addBusinessDays(new Date(),-1)).throw(RangeError));});
