const displayUserInfo = (info: {
  name: string;
  age: number;
  email: string;
  skills: string[];
  active: boolean;
}): void => {
  for (const key in info) {
    console.log(`${key}: ${info[key as keyof typeof info]}`);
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