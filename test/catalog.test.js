import {expect} from 'chai'; import {ProductCatalog} from '../src/catalog.js';
describe('ProductCatalog',()=>{let c;beforeEach(()=>c=new ProductCatalog());
it('добавляет товар',()=>{c.add({id:'1',name:'PC',category:'desktop',price:500});expect(c.getAll()).lengthOf(1);});
it('ищет по id',()=>{c.add({id:'1',name:'PC',category:'desktop',price:500});expect(c.getById('1').price).equal(500);});
it('возвращает null если товар не найден',()=>expect(c.getById('x')).equal(null));
it('фильтрует по категории',()=>{c.add({id:'1',name:'PC',category:'desktop',price:500});expect(c.getByCategory('desktop')).lengthOf(1);});
it('отклоняет неизвестную категорию',()=>expect(()=>c.add({id:'1',name:'X',category:'phone',price:1})).throw(RangeError));
it('отклоняет отрицательную цену',()=>expect(()=>c.add({id:'1',name:'X',category:'desktop',price:-1})).throw(RangeError));
it('не допускает дубликат id',()=>{c.add({id:'1',name:'PC',category:'desktop',price:1});expect(()=>c.add({id:'1',name:'Other',category:'desktop',price:2})).throw();});});
