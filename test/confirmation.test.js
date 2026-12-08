import {expect} from 'chai'; import {createOrderConfirmation} from '../src/confirmation.js';
describe('Order confirmation',()=>{
it('формирует письмо с данными заказа',()=>{const m=createOrderConfirmation({id:'A1',customerEmail:'a@b.com',total:99.5,paymentMethod:'cash'});expect(m.to).equal('a@b.com');expect(m.subject).include('A1');expect(m.body).include('99.50');});
it('отклоняет неполные данные',()=>expect(()=>createOrderConfirmation({id:'x'})).throw(TypeError));});
