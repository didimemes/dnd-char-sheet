// const dmitrii = {
//     firstName: 'Dmitrii',
//     lastName: 'Mukhin',
//     birthYear: 1998,
//     job: 'developer',
//     friends: ['Gabriela', 'Ivan', 'Igor'],
//     hasDriversLicense: true,

//     // calcAge: function(birthYear){
//     //     return 2026 - birthYear;
//     // }

//     // calcAge: function(){
//     //     console.log(this);
//     //     return 2026 - this.birthYear;
//     // }

//     calcAge: function(){
//         this.age = 2026 - this.birthYear;
//         return this.age;
//     },

//     getSummary: function(){
//         return console.log(`${this.firstName} is a ${this.calcAge()}-year old ${this.job} and he has ${dmitrii.hasDriversLicense ? 'a' : 'no'} driver's license`);
//     }
// };

// // console.log(dmitrii.calcAge());
// // console.log(dmitrii.age);
// // console.log(dmitrii['calcAge'](1998));

// console.log(dmitrii.getSummary());

// for(let rep = 1; rep<=10; rep++){
//     console.log(`Lifitng weights repetition ${rep}`);
// }

// let rep = 1;
// while(rep<=10){
//     console.log(`Lifitng weights repetition ${rep}`);
//     rep++;
// }

let dice = Math.trunc(Math.random()*6)+1;
// console.log(dice);
while(dice!==6){
    console.log(`you rolled a ${dice}`);
    dice = Math.trunc(Math.random()*6+1);
}
