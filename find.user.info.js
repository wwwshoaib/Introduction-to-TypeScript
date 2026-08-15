"use strict";
const displayUserInfo = (info) => {
    for (const key in info) {
        console.log(`${key}: ${info[key]}`);
    }
};
const obj = {
    name: "Amina",
    age: 22,
    email: "amina@email.com",
    skills: ["HTML", "CSS", "TypeScript"],
    active: true,
};
displayUserInfo(obj);
