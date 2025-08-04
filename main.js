let users = {}

for (let i = 1; i <= 10; i++) {
    let name = prompt(`Введите имя пользователя - ${i}`)
    let age = +prompt(`Введите возраст пользователя - ${i}`)

    users[`user${i}`] = {
        name: name, 
        age: age
    }
}

for (let i = 1; i <= 10; i++) {
    let userKey = `user${i}`
    console.log(`Пользователь - ${i}`);
    console.log(`Имя - ${users[userKey]['name']}`);
    console.log(`Возраст - ${users[userKey]['age']}`);
}

console.log(users);
alert('Откройте консоль что бы увидеть результат.')
