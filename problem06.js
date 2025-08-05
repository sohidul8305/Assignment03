/** Problem 06 :  (Current Salary )  */
var experience = 3;
var startingSalary = 15000;

var currentSalary = startingSalary;

//write your code here
for (var n = 1; n <= experience; n++) {
    var increase = currentSalary * 0.05;
    currentSalary = currentSalary + increase;
}
console.log(parseFloat(currentSalary.toFixed(2)));