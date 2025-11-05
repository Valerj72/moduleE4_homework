function hasProperty(propName, obj) {
    return obj.hasOwnProperty(propName);
}


const person = {
    name: "John",
    age: 30
};

console.log(hasProperty("name", person));
console.log(hasProperty("email", person));
