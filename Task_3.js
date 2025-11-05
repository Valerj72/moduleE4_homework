function createObjectWithoutPrototype() {
    return Object.create(null);
}

const emptyObj = createObjectWithoutPrototype();
console.log(emptyObj.toString);
console.log(emptyObj.hasOwnProperty);
