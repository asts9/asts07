const num = 'level'
const x = num.toString();
let rev = ''.split("");

for (let i = x.length - 1; i >= 0; i--) {
    rev.push(x[i])
}
if (rev.join("") === num.toString()) {
    console.log("True!")
}
 else {
    console.log("False");
 }