// function capitalizeWords() {
// }
// capitalizeWords("hello new world");

// let names = ["john", "jane", "james"];
// names[1] = "classified";
// console.log(names);

// let series = ["orange blossom ice cream", "black market", "the silver briefcase"];
// for (let i = 0; i < series.length; i++) {

//     console.log("episode 3: " + series[0] + " " + "episode 4: " + series[1] + " " + "episode 5: " + series[2]);

// }

// let names = ["john", "jane", "james"];
// names.unshift("jack");
// names.pop();
// console.log(names);

// let text = "32, 31, 34, 36, 31";
// let result = text.split(",").join(";");
// console.log(result);

// let num = [32, 31, 34, 36, 31, 35, 37, 38, 39, 40];
// console.log(Math.max(...num));

// let num = [32, 31, 34, 36, 35];
// let c = [...num];
// console.log(num);
// console.log(Number(2 * c[0]));

// let printNegative = [2, 3, -2, 0, -1];
// printNegative.forEach((num) => {
//     if (num < 0) {
//         console.log(num);
//     }
// });

function showPositiveNumbers(arr) {
    arr.forEach(function(number) {
        if (number > 0) {
            console.log(number);
        }
    });
}

let numbers = [2, 3, -2, 0, -1];

showPositiveNumbers(numbers);