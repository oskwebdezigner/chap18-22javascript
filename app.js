// #1
// var takeNumber = +prompt('Please Enter Table Number to Display');
// var tableLength = +prompt('Please Enter Length of Table');

// for(var i = 1; i <= tableLength; i++){
//     document.write(takeNumber, '*', i, '=', takeNumber * i, '<br>');
// }

// #2
// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// for(var i = 0; i < fruits.length; i++){
//     document.write(fruits[i], '<br>');
//     document.write('Element at index ', i, ' is ', fruits[i], '<br>')
// }

// #3
// a Counting
var counting = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15, 16,17,18,19,20];
// for(var i = 0; i < counting.length; i ++){
//     if(i == 0){
//             document.write('<strong>Counting</strong><br><br>')
//         }
//         document.write(counting[i])
//         if(i < counting.length - 1){
//             document.write(', ')
//         }
//     }

// b Reverse Counting
// for (var o = counting.length - 1; o >= 0; o--){
//     if(o == counting.length - 1){
//         document.write('<strong>Reverse Counting</strong><br><br>')
//     }
//     document.write(counting[o])
//     if(o > 0){
//         document.write(', ')
//     }
// }

// c Even Numbers
// for(var a = 0; a < counting.length; a ++){
//     var takeEvenNumbersOnly = counting[a] % 2 === 0;
//     if(takeEvenNumbersOnly){
//         document.write(counting[a]);
//         if(a < counting.length -1){
//             document.write(', ')
//         }
//     }
// }

// d Odd Numbers
// for(var a = 0; a < counting.length; a ++){
//     var takeOddNumbersOnly = counting[a] % 2 !== 0;
//     if(takeOddNumbersOnly){
//         document.write(counting[a]);
//         if(a < counting.length -1){
//             document.write(', ')
//         }
//     }
// }

// e Series
// for(var a = 0; a < counting.length; a ++){
//     var takeEvenNumbersOnly = counting[a] % 2 === 0;
//     if(takeEvenNumbersOnly){
//         document.write(counting[a] + 'k');
//         if(a < counting.length -1){
//             document.write(', ')
//         }
//     }
// }

// #4
// var bakery = ["cake", "apple pie", "cookie", "chips", "patties"]
// var inputSearch = prompt('What do you want to Order?');
// var inputValue = true

// for(var b = 0; b < bakery.length; b++){
//     if(bakery[b] === inputSearch){
//         inputValue = false;
//         document.write(inputSearch + ' is available at index ' + b + ' at our bakery')
//     }
// }
// if(inputValue === true){
//     document.write('We are sorry ' + inputSearch + ' is not availabe at our bakery')
// }

// #5 largest Number
// var numbers = [24, 53, 78, 91, 12]
// var largest = Math.max(...numbers);
// document.write(`
//     Array Items : 24, 53, 78, 91, 12<br>
//     Largest Number: ${largest}`)

// #6 Smallest Number
var numbers = [24, 53, 78, 91, 12]
var smallest = Math.min(...numbers);
document.write(`
    Array Items : 24, 53, 78, 91, 12<br>
    Smallest Number: ${smallest}`)

// #7 Multiples of 5 ranging 1 to 100
// var multiples = 5;
// var range = 20
// for (var i = 1; i <= range; i++){
//     var result = multiples * i;
//     document.write(result)
//     if(i < range){
//         document.write(', ')
//     }
// }

// #8 Merge Name
// var firstName = prompt('Please Enter First Name');
// var lastName = prompt('Please Enter Last Name');

// var fullname = firstName + ' ' + lastName;
// document.write(fullname);

// #9 length of input string
// var phone = prompt('Your Favorite Mobile Phone Model');
// document.write(`
//     My Favorite Mobile Phone is: ${phone}<br>length of string: ${phone.length}`
// )

// #10 find index of string
// var string = 'Pakistani';
// var index = string.indexOf('n');
// var length = string.length;
// document.write(`
//     String: ${string}<br>
//     Index of 'n': ${index}<br>
//     Lenth: ${length}`
// )

// #11 find last index from specific word
// var findLastIndex = 'Hello World';
// var lastIndex = findLastIndex.lastIndexOf('l');
// document.write(`
//     String: ${findLastIndex}<br>
//     Last Index of 'l': ${lastIndex}<br>
//     `
// )

// #11 find specific index of string
// var string = 'Pakistani';
// var index = string[3];
// document.write(`
//     String: ${string}<br>
//     Character at index 3: ${index}<br>
//     `
// )

// #12
// var firstName = prompt('Please Enter First Name');
// var lastName = prompt('Please Enter Last Name');

// var fullname = firstName.concat(" ", lastName);
// document.write(fullname);

// #13
// var city = 'Hyderabad';
// var rename = city.slice(5,);
// var replace = "Islam" + rename; 
// console.log(replace);



