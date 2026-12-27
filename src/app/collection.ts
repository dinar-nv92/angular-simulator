class Collection<T> {

    private items: T[] = [];
    constructor(initial?: T[]) {
        if (initial) this.items = [...initial];
    }

    // 1. Получить все элементы коллекции
    getAll(): T[] {
        return [...this.items]; 
    }

    // 2. Получить определенный элемент коллекции (по индексу)
    get(index: number): T | undefined {
        if (index < 0 || index >= this.items.length) return undefined;
        return this.items[index];
    }

    // 3. Очистить коллекцию
    clear(): void {
        this.items = [];
    }

    // 4. Удалить определенный элемент коллекции
    remove(index: number): void {
        if (index < 0 || index >= this.items.length) return;
        this.items.splice(index, 1);
    }

    // 5. Заменить определенный элемент коллекции
    replace(index: number, item: T): void {
        if (index < 0 || index >= this.items.length) return;
        this.items[index] = item;
    }
}



const numbers = new Collection<number>([10, 20, 30]);
const strings = new Collection<string>(['кот', 'пёс', 'крот']);


