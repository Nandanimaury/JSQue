const person = {
  firstName: "Rinki",
  lastName : "Sagar",
  id       : 271604,
  fullName : function() {
    return this.firstName + " " + this.lastName;
  }
};
console.log(person.fullName());
