
const product: {
    name: string,
    price: number,
    isAvailable: boolean,


} = {
    name: "Laptop",
    price: 45000,
    isAvailable: true,
}

const result1 = `${product.name} cost ${product.price} and is available: ${product.isAvailable}`;
console.log(result1)