import {expect} from 'chai'; import {ConfigurationBuilder} from '../src/configuration.js';
describe('ConfigurationBuilder',()=>{let b;beforeEach(()=>b=new ConfigurationBuilder());
it('считает цену компонентов',()=>{b.addComponent({id:'c',type:'cpu',price:300}).addComponent({id:'r',type:'ram',price:100});expect(b.calculatePrice()).equal(400);});
it('заменяет компонент того же типа',()=>{b.addComponent({id:'c1',type:'cpu',price:300}).addComponent({id:'c2',type:'cpu',price:400});expect(b.calculatePrice()).equal(400);});
it('удаляет компонент',()=>{b.addComponent({id:'r',type:'ram',price:100});expect(b.removeComponent('ram')).equal(true);expect(b.calculatePrice()).equal(0);});
it('отклоняет неизвестный тип',()=>expect(()=>b.addComponent({id:'x',type:'monitor',price:1})).throw(RangeError));
it('отклоняет отрицательную цену',()=>expect(()=>b.addComponent({id:'x',type:'cpu',price:-1})).throw(RangeError));});
