const hobbies = ["reading", "football", "coding"];
hobbies.push("music");


for(let i = 0; i < hobbies.length; i++) {
  console.log(hobbies[i])
}


const num = 7
for(let i=1; i <=12; i++) {
  console.log(`${num} * ${i}`, "=", `${num * i}`)
}

const number = 10
for(let i=0; i<=10; i++) {
  console.log(i)
}

const itemFive = 5
let i=0
while(i <= itemFive) {
  console.log(i)
  i++
}
console.log("Go!")

const numArr = [1, 2, 3, 4, 5]
let total = 0
for(let i=0; i< numArr.length; i++) {
  result = total += numArr[i]
}
console.log(result)

