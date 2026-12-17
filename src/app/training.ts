//6. Создание интерфейса, который описывает юзера.Одно поле должно быть опциональным.
interface IUser {
  id: number;
  name: string;
  surname: string;
  age: number;
  city: string;
  maritalStatus?: boolean
}

//7. Создание интерфейса, который расширяется интерфейсом User с задания №6 и имеет свои дополнительные поля
interface IEngineer extends IUser {
  post: string;
  department: string;
  phoneNumber?: number
}

//4. Создание переменной uploadStatus, которая может быть только: "loading", "success", "error".
let uploadStatus: 'loading' | 'success' | 'error' = 'loading';

// 5. Создание переменной textFormat, которая может быть только: 'uppercase', 'lowercase', 'capitalize'".
type TextFormat = 'uppercase' | 'lowercase' | 'capitalize';
let textFormat: TextFormat = 'uppercase';

//3. Создание функции, которая принимает 2 числа и возвращает их сумму. 
function sum(a:number, b:number): number {
  return a + b
}

//8. Создание функции, которая принимает строку и вариант, как именно форматировать строку (задание №5) и на основе
// этого возвращает форматированную строку.
function stringFormatting(lineText: string, formattingOption: TextFormat): string {
  switch (formattingOption) {
    case "uppercase":
      return lineText.toUpperCase();
    case "lowercase":
      return lineText.toLowerCase();
    case "capitalize":
      if(lineText.length === 0) return lineText;
      return lineText.charAt(0).toUpperCase()+lineText.slice(1).toLowerCase()
  }
}

//9. Создание функции, которая принимает строку и символ, возвращает строку без переданного символа.
function removeSign(text: string, sign: string): string {
  return text.replaceAll(sign, '')
}

//10. Создание массива объектов на основе интерфейса с задания №6. Фильтрация его по одному из параметров
const users: IUser[] = [
  {id:1,name:"Anna",surname:"Petrova",age:28,city:"Moscow"},
  {id:2,name:"Ivan",surname:"Sidorov",age:35,city:"Saint Petersburg",maritalStatus:true},
  {id:3,name:"Elena",surname:"Volkova",age:22,city:"Kazan",maritalStatus:false},
  {id:4,name:"Dmitry",surname:"Orlov",age:31,city:"Novosibirsk"},
  {id:5,name:"Olga",surname:"Morozova",age:29,city:"Yekaterinburg",maritalStatus:true},
  {id:6,name:"Kirill",surname:"Lebedev",age:50,city:"Samara",maritalStatus:false},
  {id:7,name:"Maria",surname:"Kozlova",age:33,city:"Nizhny Novgorod"}
];

const moreThan30 = users.filter(people => people.age>30);
