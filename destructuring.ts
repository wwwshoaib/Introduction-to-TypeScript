
const user: {nameOfUser: string, age: number, isAdmin: boolean} = {
    nameOfUser: 'Alia',
    age: 45,
    isAdmin: false,
}

const { nameOfUser: userName, age, isAdmin: adminStatus} = user;
console.log(userName, age, adminStatus )