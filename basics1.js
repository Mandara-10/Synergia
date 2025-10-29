let firstname="mandara";
let lastname="sumangala";
console.log(firstname+" "+lastname);
console.log(firstname.toUpperCase())
console.log(lastname.toLowerCase())


console.log(firstname.replace("mandara","papu"))


console.log(firstname[0])
console.log(firstname.substring(0,3))

let fruits=['apple','banana','grapes','mango','orange','kiwi']; 
fruits.push('pineapple')
console.log(fruits)

fruits.shift()

fruits =fruits.filter((fruit)=>{ fruits == 'banana'})