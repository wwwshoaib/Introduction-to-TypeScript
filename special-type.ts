
//special type of TypeScript


//Union Type

function calculateTax(amount: number | string , taxRate: number): number {
    if (typeof amount == 'string') {
        amount = parseFloat(amount)
    }

    return amount - amount * taxRate;
}


const myTax = calculateTax('200', 0.05);
const samiaTax = calculateTax(200, 0.05);



console.log(myTax, samiaTax);

//null
const myFuture: number | null = null

//any
//unknown
//never
//undefine
//union date type
/**
 * ### ph14 — TypeScript Types: Simple Meaning

| Type        | Simple Meaning                                         |
| ----------- | ------------------------------------------------------ |
| `any`       | Anything / any type of value                           |
| `unknown`   | Any value, but you must check its type before using it |
| `never`     | A value that is never returned                         |
| `undefined` | No value has been assigned                             |
| `union`     | One of multiple possible types                         |
| `Date`      | An object used to store date and time                  |

 */


