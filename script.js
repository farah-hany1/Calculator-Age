function CalculatorAge() {
    let birthyear = document.getElementById("birthyear").value;
    let currentyear = new Date().getFullYear();
    let age = currentyear - birthyear;
    console.log(age);
    document.getElementById("result").innerHTML = "Your Age is: " + age;
}