export const CATEGORIES = ['server','desktop','laptop','handheld'];
export class ProductCatalog {
  #products = new Map();
  add(p) {
    if (!p?.id || !p?.name) throw new TypeError('У товара должны быть id и name');
    if (!CATEGORIES.includes(p.category)) throw new RangeError('Неизвестная категория компьютера');
    if (!Number.isFinite(p.price) || p.price < 0) throw new RangeError('Цена должна быть неотрицательной');
    if (this.#products.has(p.id)) throw new Error('Товар с таким id уже существует');
    this.#products.set(p.id,Object.freeze({...p})); return this.#products.get(p.id);
  }
  getById(id) { return this.#products.get(id) ?? null; }
  getByCategory(category) {
    if (!CATEGORIES.includes(category)) throw new RangeError('Неизвестная категория компьютера');
    return [...this.#products.values()].filter(p=>p.category===category);
  }
  getAll() { return [...this.#products.values()]; }
}
