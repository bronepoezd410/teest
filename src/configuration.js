const TYPES=['cpu','ram','storage','gpu'];
export class ConfigurationBuilder {
  #components=new Map();
  addComponent(c) {
    if (!c?.id || !c?.type) throw new TypeError('У компонента должны быть id и type');
    if (!TYPES.includes(c.type)) throw new RangeError('Неизвестный тип компонента');
    if (!Number.isFinite(c.price)||c.price<0) throw new RangeError('Цена компонента должна быть неотрицательной');
    this.#components.set(c.type,Object.freeze({...c})); return this;
  }
  removeComponent(type) { return this.#components.delete(type); }
  calculatePrice() { return [...this.#components.values()].reduce((s,c)=>s+c.price,0); }
  getComponents() { return [...this.#components.values()]; }
}
