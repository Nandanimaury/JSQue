// function Person(name) {
//   if (!new.target) {
//      throw new Error("You must use 'new' to call this function!");
//   }
//   this.name = name;
// }

// let p1 = new Person("Nandani"); // ✅ works
// let p2 =  Person("Maurya");      // ❌ Error: You must use 'new'
// console.log(p1);
// console.log(p2);
 


function Student (n,a,w) {
    this.name = n;
    this.age =  a;
    this.work = w;
}
 console.log( new Student ("Rinki",12, "study"));


