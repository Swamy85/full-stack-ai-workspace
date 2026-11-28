function calc(price,quantity=2){
    const total=price*quantity;
    return total;
}
const res=calc(500);
console.log(`Total: ${res}`);