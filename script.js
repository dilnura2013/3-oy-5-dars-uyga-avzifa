let arr = [10, 20, 30, 40];
alert("Sizning arrayingiz soni " + arr.length + " ta");

console.log("Boshlang'ich array:", arr);

let javob = confirm("Array boshidan olib tashlamoqchimisiz?");

if (javob) {
   arr.shift();
   console.log("Yangi array:", arr);
} 
