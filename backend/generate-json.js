const fs = require("fs");
const { faker } = require("@faker-js/faker");

const generateData = () => {
  const data = [];

  for (let i = 0; i < 2_000_000; i++) {
    data.push({
      id: i + 1,
      name: faker.person.fullName(),
      email: faker.internet.email(),
      age: faker.number.int({ min: 18, max: 80 }),
      city: faker.location.city(),
    });

    if ((i + 1) % 100000 === 0) {
      console.log(`Сгенерировано ${i + 1} элементов...`);
    }
  }

  return data;
};

const data = generateData();

console.log("Запись в файл...");
fs.writeFileSync("million-items.json", JSON.stringify(data));
console.log("Готово! Файл million-items.json создан");
