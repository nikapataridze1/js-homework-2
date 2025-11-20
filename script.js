// #1

var numbers;

for (let numbers = 5; numbers <= 100; numbers++) {
  console.log(numbers);
}

// #2

let array1 = [1, 2, 4, -1, -3, 8, 7, 0, -5, 18, 12];

for (let element = 0; element < array1.length; element++) {
  const value = array1[element];
  if (value > 0 && value < 10) {
    console.log(value);
  }
}

// #3

let sum = 0;
let array2 = [1, 2, 3, 4, 5];

for (let value = 0; value < array2.length; value++) {
  sum = sum + array2[value];
}

console.log(sum);

//  #4

console.log(sum / array2.length);

//  #5

let user = {
  firstname: "giorgi",
  lastname: "smith",
  age: 25,
  studentstatus: "active",
};

console.log(user.studentstatus);

//  #6

let user2 = {
  name: "anna",
  age: 20,
  studentstatus: "active",
};

if (user.age < 18 && user.studentstatus == "active") {
  console.log("hello user");
} else if (user.name == "levani") {
  console.log("hello levani");
} else if (user.studentstatus == "active" || user.age < 25) {
  console.log("is active");
} else {
  ("error");
}

let checkUser =
  user.age < 18 && user.studentstatus == "active"
    ? "hello user"
    : user.name == "levani"
    ? "hello levani"
    : user.studentstatus == "active" || user.age < 25
    ? "is active"
    : "error";

console.log(checkUser);

//  #7

let array6 = [2, 3, 5, 1, 0, 25, 24, 11, 100, 6, 7, 10];

for (let value = 0; value < array6.length; value++) {
  if (array6[value] % 2 == 0 && array6[value] != 0) {
    console.log(array6[value]);
  }
}

//  #8

let users = [
  { username: "giorgi", status: false },
  { username: "levani", status: false },
  { username: "anna", status: true },
];

for (let value = 0; value < users.length; value++) {
  if (users[value].status == true) {
    console.log(users[value].username);
  }
}

//  #9

let array7 = [32, 14, null, "40", 50];

for (let value = 0; value < array7.length; value++) {
  let number = Number(array7[value]);

  if (number % 5 == 0 && number != 0) {
    console.log(number);
  }
}

//  #10

let array8 = [
  [2, 3, 5, 11],
  [1, 35, 11],
  [12, 36, 24],
];

for (let element = 0; element < array8.length; element++) {
  for (let second = 0; second < array8[element].length; second++) {
    if (array8[element][second] > 30) {
      console.log(array8[element][second]);
    }
  }
}
