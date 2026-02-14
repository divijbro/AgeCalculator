function calculateAge(){
    let birthYear = "";
    birthYear = document.getElementById("myTextbox").value;
    age = 2026 - birthYear;
    view = "Your age is " + age;
    document.getElementById("age").innerText = ("Your age is ", view);
}