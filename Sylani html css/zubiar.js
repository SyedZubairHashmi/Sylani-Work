// alert("kaisai hu bhia")

// alert and variable for string        
// var name = "zubair";
//  name = "rahil"
// alert(name)
// var name = "noman"
// alert(name)


// variable for number
//  var weight = 150;
//  alert(weight + 50)


//  var aqib = "03294239"
//  var umer = "00000000"
//  var total = aqib + umer                 //congatanation
//  alert(total)


                                // Math Expresion
// Addition
// subtraction
// multiplication

// and modules %   it give the reminder value which left after division
// var left= 10 % 3;
// alert(left)
  
                                  // Math Expresion unfamilia
// var age =18;
             

                                                                        // assigment 04


                                                                         
                        //  3rd week of javascript
        //  Example 01
// var firstName;           // declare variable
// var Last_name;
// var address = "main street"; 

// firstName = "zubair";         // assign a value
// Last_name = "ahmed";

// address = "first street";  // re assign the and modify it

// console.log(firstName, Last_name , address);
// alert(firstName + " "+ Last_name + " " + address);
// document.write(firstName + " "+ Last_name + " " + address)

                            //   use of backite
// document.write(`${firstName} ${Last_name} ${address}`);


// var number =3;
// number +=3;         // number =number + 3;
// number -=3;
// number *=4;
// console.log(`my number will be in next semester ${number +=50}`);

    //  BODMAS RULE IN JAVASCRIPT

    //   Question 01
// var score1 = 5;
// var score2 = 45;
// var score3 = 50;

// var totalScore = score1 + score2 + score3;
// var averegeScore = totalScore/3;

// console.log("total score =",totalScore);
// console.log("averege score =",averegeScore);

// var plate = 20;
// var peaople = 7;
// var remainingPlates= plate % peaople;
// console.log(remainingPlates)

//  //  Question 02

// var street = "11";
// var country  = "pakistan";
// var fullMailingAddress = ` ${street} ${country}`;
// console.log(fullMailingAddress);


//   // Question 03
// var fruits = ['applle', 'mango', 'orange','banana',45];
// var firstFruit= fruits[0];
// fruits[4]="peach";
// console.log(fruits);

            //  Data type
// var text = "hello";
// var number = 34;
// var bool = true;
// var result = null;
// var cgpa ;


// console.log(typeof text);

// console.log(typeof number);

// console.log(typeof bool);

// console.log(typeof result);

// console.log(typeof cgpa);
          
        // Array
    
// var students = ['zubair', 'hashmi', 'khalid', 'umer'];
// console.log(students[1])



                                                                //       3/3/2024

//  Example 01
// var resturent = ['Biryani','Qorma','karayee','nihary','chubin'];

// var name = prompt("Ap ko kis shelf ka kana chahyai ");
// alert(`user ko shelf number ${name} ${resturent[name]} ka kana do`);

//  Example 02
// var lunchtimes = ['Biryani','Qorma','karayee','nihary','chubin','sabzi','dall'];
// var day = ["monday","tuesday","wednesday","thursday","firday","saturday"];
// var employeeInput = prompt('konsey din ka kanay ka pouchna hai?? ')
// alert(`Aaj ${day[employeeInput -1]} din hai aur humai milaigy, ${lunchtimes[employeeInput -1]}`);

// if else condition
// var lunchtimes = ['Biryani','Qorma','karayee','nihary','chubin','sabzi','dall'];
// var day = ["monday","tuesday","wednesday","thursday","firday","saturday"];
// var question = prompt("aj konsa din hai bata jaldi");
// if (question == "monday"){
//            alert("Aaj "+ day[0] + " din hai , aur aj "+ lunchtimes[0] +" hai");

// }
// if (question == "tuesday"){
//         alert("Aaj "+ day[1] + " din hai , aur aj "+ lunchtimes[1] +" hai");

// }
// if (question == "wednesday"){
//         alert("Aaj "+ day[2] + " din hai , aur aj "+ lunchtimes[2] +" hai");

// }
// if (question == "thursday"){
//         alert("Aaj "+ day[3] + " din hai , aur aj "+ lunchtimes[3] +" hai");

// }

// var city = prompt("konsai city sai hu");
// if(city=="karachi"){
//         alert("correct!");
// }

//      comparison
// var isUserblind = false;
// var age = prompt("how old are you");
// if (age == 18 && !isUserblind){
//         alert("you are elligeble")

// }
// if( age < 18 && isUserblind){
//         alert("you are not elligeble for license")
// }
// if (age > 18 && !isUserblind){
//         alert("you are elligeble for license ")
// }
// if(isUserblind){
//         alert("maf kar yar")
// }

                                                                                // 9/3/2024

// var fruits1 = ["mango ", "apple","orange",45];
// var firstFruit1 = fruits1[0];
// fruits1[3] = "grapes";
// console.log(firstFruit1);
// console.log(fruits1);

                                                                                // function
        //   function get parameter
// function betapanila (liquid){
//         console.log("glass uta " + liquid + "la")
//         console.log("aur cooler kai pass ja"+ liquid+ "bar lai")
//         console.log("aur cooler ka null kol ")
//         console.log(liquid+"ka glass bar kai lai kai a jaldi sai")
// }
// console.log("--------------<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>-----------------");
// betapanila()
// console.log("--------------<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>-----------------");
// betapanila("pani");
// console.log("--------------<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>-----------------");
// betapanila("chai");
// console.log("--------------<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>-----------------");
// betapanila("doodh soda");                           //we pass argument from function

// function greet(name){
//         if(name == "ishtiaq"){
//                 alert('you are not allowed')
//         }else{
//                 console.log("Hello there is " + name);
//         }
        

// }

// var username = prompt("Enter your name");
// greet(username);
                                                //    task 01

// var userEamil;
// var userPassword;

// function singupFunction(){
//         userEamil = prompt("Please Enter your email");
//         userPassword = prompt("Please Enter your Password");

//         if(userEamil == 'zubairhashmi423@gmail.com'){
//                 alert("Welcom to the website");
//         }else{
//                 alert("Wrong credentilas")
//         }
//         if(userPassword == 'syllani'){
//                 alert("welcom to the website")
//         }else{
//                 alert("wrong password not found")
//         }
// }

                                                //    task 02

// juicer machine
// pass fruits as argument
// cut into pieces
// creat its juices
// serve it to the customer

// var fruitsj = prompt("Enter fruit name to make it juice")
// function juicerMachine(fruits1,fruits2){
//         if(fruits2){
//                 console.log(`${fruits2} ka juice bna jaldi sai`);
//                 console.log(`cut ${fruits2} into pices aur is ko machine mai dalo`);
//                 console.log(`make ${fruits2} juice`);
//                 console.log(`serve ${fruits2} juice to customer`)
        
//         }else{
//                 console.log(`${fruits1} ka juice bna jaldi sai`);
//                 console.log(`cut ${fruits2} into pices aur is ko machine mai dalo`);
//                 console.log(`make ${fruits2} juice`);
//                 console.log(`serve ${fruits2} juice to customer`)
//         }
        

// }

// juicerMachine('apple');        //here only one argument pass and in fun there is twwo variable so 2 will be undefine







// function singUpFunction1(){
//         var userEamil1 = prompt("write your Email Address","zubairhashmi@gamil.com")
//         var username1 = prompt("Enter your Name","zubairhashmi")
//         var userAge = prompt("Please Enter yor age","13")
//         var userPassword1 = prompt("Write your password","zubair000");
//         var userCPassword1 = prompt("Conform password","zubair000");
//         console.log( userEamil1 +"==>Email")
//         console.log( username1 + "==>Name")
//         console.log( userAge + "==>age")
//         console.log( userPassword1 +"==>Password")
//         console.log( userCPassword1+ "==>Conform Password")
//       if(userEamil1 && username1 && userAge && userCPassword1 && userCPassword1 ){

//       }else{
//         alert('I want all the field')
//       }

//        return
//         // if(userAge < 12){
//         //         alert(`you are not eligible kiu kai tum ${12 - userAge} saal chutai hu`)
//         // }else{
//         //         if(userCPassword1 == userCPassword1){
//         //                   if(userPassword1.length >=8){

//         //                   }
//         //         }else{
        //         //         }
        //         //                 alert(`your password and conform are not same`)
        //         // }

// }
 

                        //  else if      Example
// var doodhsoda = prompt("doodhsoda lai kar a")

// if(doodhsoda){
//         alert("class hogy")
// }else if(prompt("pakola hai ")){
//         alert("class hu gi")
// }else{
//         alert("class nahi hugy")
// }
                                        // Example
// userInput  = prompt("Enter job name")
// if(userInput == 'React'){
//         alert("ye lo react ki job")
// }else if (userInput == "Pythone"){
//         alert("yelo pythone ki job")
// }else{
//         alert(`yar ${userInput} ka job nahi hai humarai pss`)
// }


                                                //       Array builtin Methods


                                                           //   function return use
// function creatCalculaterTotal(subTotal, tax){
  
//     return subTotal + tax 

// }

// var order1 = creatCalculaterTotal(150,12);
// var order2 = creatCalculaterTotal(260,22);
// var order3 = creatCalculaterTotal(365,35.2);
//  console.log(order1, "===> order1")
//  console.log(order2, "===> order2")
//  console.log(order3, "===> order3")

                        //   Array element access          and also add and remove pop and push function usege

// var student = ["zubair","umair","faheem","ibraheem", 10 , ["html ","node.js"]];
// console.log(student[3])


// var pets = ["Cat","Dog","Cow","lion"];
// console.log("Original array",pets)
// pets.pop()
// console.log("remove one pet",pets);
// pets.pop();
// console.log("remove one more pet",pets);
// pets.push("lion");
// console.log("we add one pet", pets)
// pets.unshift("cow");
// console.log("we add at start some element", pets);
// pets.shift();
// console.log("We remove some element from the begning of the array",pets)

                                                        //        23/03/2024  variable,var ,let ,const function
// var jab chahu change karsaktai hu
// making variabke is declaration    it only one time
//give value to variable is initialize or assign it multiple time assign 
// let declare one time declare and assign multyple time
// const one time declare and at that initialize

// var student = 'zubair'
// function greet(){
    
//         alert(student);
// }
// var student = "sufyan";
// greet()

// let student2 = 'zubair'
// function greet2(){
    
//         alert(student2);
// }
// let student = "sufyan";
// greet2()


// const that will declare one time and assign will also must at a time of declaration
// example of const let and var

// {
//         var student = "zubair"
//         let student1 = "faheem"
//         const student2 = "ibraheem"

// }

// console.log(student)         //it print and accesable 
// console.log(student1)        //it will not accesable because it is blockscopped  let
// console.log(student2)       // it will not accesable because it is blockscopped const
//   but we can de make let and const again ourside that curly bracket

                                                          //    24/03/2024

                //   splice      delete and insurt many element at a time
// const animal = ['cat','cow','dog','goat']
// animal.splice(2,1,'haathi','cheetha')
// animal.slice(1, 2,'bili','murgha','lomry')
// console.log(animal)


// const studentf = ['zubair','umair','rehan','badder','faheem','ibrahim']
// studentf.splice(3,2,'asher','khalid','uzaire')
// console.log(studentf)
// studentf.slice(2,5,'khan')
// console.log(studentf)
// var cityToCheck = prompt("What is your city")
// var cleanestCities = ["Chenyenna","sante franceseco","tokyo","islamabad","london"]
// for(i=0; i<=cleanestCities.length; i++){
//         if(cityToCheck == cleanestCities[i]){
//          console.log(`it is one of the cleanest City `)
//         }
// }



                                                                // for loop anf if else and break and also ture and false use
// var food = ["biryani","tikka","dahi rabri","fruit chaat","samosay"]
// var userDemand = prompt(`keya saman chahyai`)
//  var orderAvailable = false;

// for(var i = 0;i<food.length; i++ ){
//         if(userDemand == food[i]){
//                 alert(`Yes your ${userDemand} order is available ${i}`)    //if desired element found then it will break if we not use break so loop completely run
//                 break;
//         }else{
//                 alert(`${userDemand} order is not available at counter no ${i}`)                  //it check and show all counter 
//         }
// }

// seconed way of using not

// for(var i = 0;i<food.length; i++ ){
//         if(userDemand == food[i]){
//                 alert(`Yes your ${userDemand} order is available ${i}`)    //if desired element found then it will break if we not use break so loop completely run
//                 orderAvailable = true;
//                 break;
//         }

// }
// if(!orderAvailable){
//         alert(`${userDemand} order is not available at counter no ${i} `)
// }


// var student = ["zubair","ibrahim","noman","faheem"]
// var managementCalledStudent = prompt(`What is the name of the student`);
// var isStudentAvailable = false;             //it is flag

// for(var i=0; i< student.length; i++){
//         if(managementCalledStudent == student[i]){
//                 alert(`Aja bhia management nai bulaya hai `)
//                 isStudentAvailable = true;
//                 break
//         }      
//         // else{
//         //         alert(`${managementCalledStudent} class mai nahi hai`)
//         // }
        
// }

// if(!isStudentAvailable){
//         alert(`${managementCalledStudent} class mai nahi hai`)
// }


// 3/30/2024                              nested loop

// var actor = ["cheeli","rehana","atif","baga"]
// var song = ["ohho","bzz","heehee"]
// var actorSong = [];
 
// for(var i=0; i<actor.length; i++){
//         for(var j=0; j<song.length; j++){
//                 actorSong.push(actor[i]+song[j])
//                 // console.log(actorSong[i])
//         }
// }

// var food = ["biryani","qorma","daal","qima","gosht"]
// var coldDrink = ["pakola","colaNext","Fizzup"]

// for(var i=0; i<food.length; i++){
//         for(var j=0; j<coldDrink.length   ; j++){
//                 console.log(`Hamaray pass hai aj khanai mai ${food}, aur sath mai resturent ki taraf ${coldDrink} free`)
//         }
// }


                        //  slide work start slide no 26

                                                                //      Object

// var resturent = [
//         {
//                 name : "biryani",
//                 price: 200,
//                 person: 1,

//         }
//         ,
//         {
//                 name : "korma",
//                 price: 300,
//                 person: 1,
//         }
//         ,
//         {
//                 name: "nihary",
//                 price: 500,
//                 person: 2,
//         }
// ]
// console.log(resturent[1])
                
// var car ={}
// var car = {
//         make: 'suzuki',
//         model: 'mehran',
//         year: 2010,
//         colors: ['white','red','black'],
//         hybrid: true,
//         drive: function(){
//                console.log("Gari chal rahi hai")
//         },
//         stop: function(){
//                console.log ("Gary chalna rok gayee hai ")
//         }

// }

// console.log(car.colors)

                                                //     Revision 20/04/2024
// for(var a=1; a<=10; a++){
//         for(var b=1; b<=a; b++){
//                 document.write("*")
//         }
//          document.write(`<br>`)

// }
//  document.write(`<br>`)

                                                        //    20/04/2024          here avoid repeateting the code and always focus on case senstivity

// let userName = prompt("Enter your name") // Zubair//ZUBAIR
// userName = userName.toLocaleLowerCase();
// if(userName === 'sufyan'){
//         alert('you have admin access')
// }else if(userName === 'zubair'){
//      alert('you have admin access')
// }else if(userName === 'faheem'){
//         alert('you have admin access')
// }else{
//         alert('you do not have admin access')
// }

                                                                //  Switch case which have multiple option as if else for loop while loop

// switch (userName){
//         case "sufyan" :
//                 alert('you have admin access');
//                 break;
//         case "zubair" :
//                  alert('you have admin access');
//                 break;
//         case "faheem" :
//                 alert('you have admin access');
//                   break;
//          case "faheem" :
//                 alert('you have admin access');
//                 break;
//         default:
//                 alert('you donnot have admin access')

// }


                                 //      ludo to get a number and show from computer by random methhod as input
// var dice = Math.random()
// switch(dice){
//         case 1:
//                 alert("you got 1 number")
//                 break;
//         case 2:
//                 alert("you got 2 number")
//                 break;
//         case 3:
//                 alert("you got 3 number")
//                 break;   
//         case 4:
//                 alert("you got 4 number")
//                 break;  
//         case 5:
//                 alert("you got 5 number")
//                 break;
//         case 6:
//                 alert("you got 6 number")
//                 break;
//         default:
//                 alert("you miss the turn")                           
// }


                                                        //      ludo to get a number and show frome user as input
// var dice1 = parseInt(prompt("Enter a number"))
// switch(dice1){
//         case 1:
//                 alert("you got 1 number")
//                 break;
//         case 2:
//                 alert("you got 2 number")
//                 break;
//         case 3:
//                 alert("you got 3 number")
//                 break;   
//         case 4:
//                 alert("you got 4 number")
//                 break;  
//         case 5:
//                 alert("you got 5 number")
//                 break;
//         case 6:
//                 alert("you got 6 number")
//                 break;
//         default:
//                 alert("you miss the turn")                           
// }

                                                                                // for loop

// for (var i=0 i<10; i++){
//         console.log("For loop chala hai")
// }

                                                                        // While loop

// var j = 0;
// while(j<10){
//         console.log("while loop chala hai")
//         j++;
// }


                                                                                // Do while loop it run only time atleast
// var a = 0;
// do{
//         document.write("zubair<br>")
//         a++;

// }while(a<=10)
// while(a>=1)   that condition will be infinit because a=0 then print and then a=1 after that it chek the condition then a=1(a>=1) it will true and then it print and a++ a=2
//  become like that it run infinite    

                                //       27/04/2024
// const person = {
//         name: "peter",  //object property name
//         greeting(){
//                 //method
//                 console.log("hello sir")
//         },



// }

// console.log(person.name)
// // greeting() it will not beacuse it is in person object 
// console.log(person.greeting())


// namee= "zubair hashmi i am 21 years old"
// console.log(namee.indexOf("u"))
// console.log(namee.charAt(2))
// console.log(namee.startsWith("zu"))
// console.log(namee.includes("air"))
// console.log(namee.slice(0,3))
// console.log(namee.slice(3))
// console.log(namee.trim())
// console.log(namee.slice(-3))
// console.log(indexOf("21"))
// console.log(namee.split(" "))   // split break a string by any thing like here we break string by space and make it in array
// console.log(namee.join(" "))   //it join 


// Question #8


// function fullName (firstName,LastName){
//       var result = firstName+ " "  + LastName;
//       firstName.charAt(0).toUpperCase()
//       firstName.slice(1).toLowerCase()
//       return  firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase()  //result.toUpperCase();
// }
// var fullNameResult= fullName("zubair","noman")
// console.log(fullName)
// console.log(fullName("zubair","noman"))



// var student = ["zubair","umair","faheem"]
// var student2 = student
// student2.push("ibraheem")
// console.log(student2)  //that both will be add ibrahim beacause we use reference
// console.log(student)    // it also add ibrahim beacause we use reference
// student2.length = 0 //so it 0 student also
// console.log(student2)
// console.log(student) 

                                                // powerfull Array methods
                                                // 11/05/2024
// function juicerMachine(fruits){
//         console.log(`mai ${fruits} ka juice banaty hu`)

// }
// function zubair(jm){
//         console.log(`mai juice nahi banata`) //these will call as hagher order function
//         jm(`apple`) // call back function call in zubair with argument
// }

// zubair(juicerMachine)  //we pass function as argument from an function


                                                        // Arrow function
// juicerMachine1 = (fruits1) => {
//         console.log(`mai ${fruits1} ka juice banaty hu`)

// }
// zubair1 = (jm1) => {
//         console.log(`mai juice nahi banata`) //these will call as hagher order function
//         jm1(`apple`) // call back function call in zubair with argument
// }

// zubair1(juicerMachine1)  //we pass function as argument from an function

                                                        // simple apply loop on array
// const bankery = ['cold drink','biscuit']
// var item = 'juice';
// for(var i = 0; i<bankery.length; i++){
//         if(item == "cold drink"){
//                 console.log('yes your item is availaible')
//         }else if(item == "biscuit"){
//                 console.log('yes that item is availaible')
//         }else{
//                 console.log("your item is not availaible")
//         }
// }

                           //  use for each powerfull method use to apply loop with out use loop and it do not return new array

// const bankery = ['cold drink', 'biscuit'];
// const item = 'juice';

// bankery.forEach((product) => {
//     if (item === product) {
//         console.log(`Yes, ${item} is available.`);
//     } else {
//         console.log(`Sorry, ${item} is not available.`);
//     }
// });

// Define an array of mobile objects with name and price
// const mobileModels = [
//         { name: 'iPhone 13', price: 799 , age : 20},
//         { name: 'iPhone 11', price: 499 , age : 27},
//         { name: 'Samsung Galaxy S22', price: 899 , age : 25},
//         { name: 'Google Pixel 6', price: 599 , age : 24},
//         {name: 'OnePlus 10 Pro', price: 999 , age : 22},
//         {name: 'OnePlus 11 Pro', price: 1099 , age : 21},

// ]

//map is higher order function and get parameter and it return any thing strickly and use for modification
// const age2 = mobileModels.map((bc) => {
//         return bc.age +30
// })
// console.log(age2)

//                                use filter
// const nasal = mobileModels.filter((itemm) => {
//         return itemm.name == "Google Pixel 6"
        
// })
// console.log(nasal)


//filter is also higher order function and used to filter data of the given array and return data at codition also 
// const mobileGreat500 = mobileModels.filter((mobile)=> {
//         return mobile.price > 500
// })
// const mobileGreat5001 = mobileModels.filter((mobile)=> {
//         return mobile.price > 500
// })
// console.log(mobileGreat500)

// const mobile = mobileModels.find((itemmm)=>{
//         return itemmm.price == 799
// })
// console.log(mobile)
                                        //use of map as modification
// const person = [
//         {
//                 name : "zubair",
//                 age: 22,
//         },
//         {
//                 name : "noman",
//                 age: 21,
//         },
//         {
//                 name : "sufyan",
//                 age: 25,
//         },
//         {
//                 name : "aqib",
//                 age: 26,
//         }
// ]

// const allbandas = person.map((banda)=>{  // 1 zubair age // 2 noman  age // 3 sufyan   age........
//         return{
//            ...banda,
//            nationality: "pakistan"
//         }
// })
// console.log(allbandas)


//                                      Dom use   12/05/2024
// document.body.style.backgroundColor = "black"
// document.body.style.color = "white"    
//                                                           small task of map return  only one property also
//                                                           filter it return whole object
//                                                            and 
                                                        //    find  it also return whole object             
// const student = [
//         {
//                 id:1,
//                 name:'peter',
//                 score: 80,
//                 favoriteSubject: 'math',

//         },
//         {
//                 id:2,
//                 name:'zubair',
//                 score: 90,
//                 favoriteSubject: 'math',

//         },
//         {
//                 id:3,
//                 name:'sufyan',
//                 score: 91,
//                 favoriteSubject: 'math',

//         },
//         {
//                 id:4,
//                 name:'noman',
//                 score: 70,
//                 favoriteSubject: 'math',

//         },
//         {
//                 id:5,
//                 name:'saim',
//                 score: 60,
//                 favoriteSubject: 'math',

//         },

// ]

// const upDateStudent = student.map((num) =>{
//         return{                                          //   it return a object here we can return any thing
//                 ...num,               // spread operater to donot toch real array
//                 role: 'student'
//         }
// })
// console.log(upDateStudent)
// const highScore = student.filter((hg)=>{
//         return hg.score >= 80 && hg.role == 'student'
// })
// console.log(highScore)
// const specified = student.find((fnd)=>{
//         return fnd.id == 2
// })
// console.log(specified)
// const mapCondition = student.map((std)=>{
//         return{
//                 role:std.name == 'sufyan' ? 'teacher': 'bachai',
//                 ...std
//         }
// })
// console.log(mapCondition)



// var colorShop = [
//         {       size:'gallon',
//                 color:'blue',
//                 Number:4001,
//                 quantity:4,
//                 price:3020,
//         },
//         {      
//                size:'gallon',
//                color:'white',
//                Number:4000,
//               quantity:6,
//               price:3000,
//         },
//         {       
//                 size:'gallo',
//                 color:'black',
//                 Number:4006,
//                 quantity:3,
//                 price:3010,
//         },
// ]

// colorShop.forEach((nu) =>{
//         console.log(`${nu.Number} = ${nu.quantity}`)
// })
// var fnd1 = colorShop.find((fnd2) =>{
//         return fnd2.color == "black";
// })
// console.log(fnd1)
// var fltr = colorShop.filter((flt) =>{
//       return  flt.Number < 4002
// })
// console.log(fltr)
// var editedPrice = colorShop.map((prc) =>{
//         return {
//                 ...prc,
//                 price:prc.size == "gallon " ? 3500:3000
//         }
// })
// console.log(editedPrice)


                                        //   reduce methods  18/05/2024
                                
const students = [
        {
                name: 'adil',
                age: 23,
                score:190,
                favourate:"english"
        },
        {
                name: 'hasnain',
                age: 11,
                score:120,
                favourate:"urdu"
        },
        {
                name: 'umer',
                age: 18,
                score:140,
                favourate:"english"
        },
        {
                name: 'zubair',
                age: 21,
                score:180,
                favourate:"physics"
        },
        {
                name: 'faheem',
                age: 22,
                score:130,
                favourate:"math"
        },
]

const totalScore = students.reduce((ini,crr) =>{
        return ini + crr.score

},0)
var arrLength = students.length
var averegeScore = totalScore/arrLength;
console.log(`${averegeScore}`)
console.log(`total student lenght : ${arrLength}`)
console.log(`total student score : ${totalScore}`)

const favoriteCounts = students.reduce((acc, student) => {
        // Get the favourite subject of the current student
        const fav = student.favourate;
        
        // If the subject is already in the accumulator, increment its count
        if (acc[fav]) {
            acc[fav]++;
        } else {
            // Otherwise, initialize it with a count of 1
            acc[fav] = 1;
        }
        
        return acc;
}, {});
    
console.log(favoriteCounts);



// const dice = Math.floor(Math.random()*6+1)          //if which number we multiply at  that will be limit like here 6 if we *10 so its limit will be 10 and +1 so here never 0 come
// console.log(dice)
// var week = ['sun','mon','tues','wed','thurs','fri','saturday']
// var month = ['jan','feb','march','april','may','june','july','agust','september','october','november','december']
// var date = new Date()
// console.log(date)
// console.log(date.getDate())
// console.log(date.getDay())
// console.log(date.getFullYear())
// console.log(date.getTime())
