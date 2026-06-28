function calculator(){
    num1 = parseFloat(document.getElementById("num1").value);
    num2 = parseFloat(document.getElementById("num2").value);
    operation = document.getElementById("operation").value;

    if(isNaN(num1) || isNaN(num2)){
        alert("Please enter valid numbers");
        return;
    }
    if(operation === "divide" && num2 === 0){
        alert("Cannot divide by zero");
        return;
    }
    if(num1 >= 999999999999999 || num2 >= 999999999999999){
        alert("Please enter numbers less than 15 digits");
        return;
    }
    if(num1 <= -999999999999 || num2 <= -999999999999){
        alert("Please enter numbers greater than -12 digits");
        return;
    }
    let result;
    
    if(operation === "add"){
        fetch(`http://localhost:3000/calculator/plus?a=${num1}&b=${num2}`)
        .then((res) => {
            return res.json();
        })
        .then((data) => {
            document.getElementById("result").innerHTML = data.result;
        });
    }
    else if(operation === "subtract"){
        fetch(`http://localhost:3000/calculator/subtract?a=${num1}&b=${num2}`)
        .then((res) => {
            return res.json();
        })
        .then((data) => {
            document.getElementById("result").innerHTML = data.result;
        });
    }
    else if(operation === "multiply"){
        fetch(`http://localhost:3000/calculator/multiply?a=${num1}&b=${num2}`)
        .then((res) => {
            return res.json();
        })
        .then((data) => {
            document.getElementById("result").innerHTML = data.result;
        });
    }
    else if(operation === "divide"){
        fetch(`http://localhost:3000/calculator/divide?a=${num1}&b=${num2}`)
        .then((res) => {
            return res.json();
        })
        .then((data) => {
            document.getElementById("result").innerHTML = data.result;
        });
    }
}

function bmi(){
    let weight = parseFloat(document.getElementById("num1").value);
    let height = parseFloat(document.getElementById("num2").value);
    
    if(isNaN(weight) || isNaN(height)){
        alert("Please enter valid numbers");
        return;
    }
    if(height <= 0 || weight <= 0){
        alert("Height and weight must be greater than zero");
        return;
    }
    if(weight >= 999999999999999 || height >= 999999999999999){
        alert("Please enter numbers less than 15 digits");
        return;
    }
    if(weight <= -999999999999 || height <= -999999999999){
        alert("Please enter numbers greater than -12 digits");
        return;
    }
    
    fetch(`http://localhost:3000/bmi?weight=${weight}&height=${height}`)
    .then((res) => {
        return res.json();
    })
    .then((data) => {
        document.getElementById("result").innerHTML = data.bmi;
        document.getElementById("result_category").innerHTML = data.category;
    });

}

function aboutme(){
    fetch(`http://localhost:3000/aboutme`)
    .then((res) => {
        return res.json();
    })
    .then((data) => {
        document.getElementById("name").innerHTML = data.name;
        document.getElementById("nickname").innerHTML = data.nickname;
        document.getElementById("age").innerHTML = data.age;
        document.getElementById("gender").innerHTML = data.gender;
        document.getElementById("occupation").innerHTML = data.occupation;
        document.getElementById("school").innerHTML = data.school;
        document.getElementById("faculty").innerHTML = data.faculty;
        document.getElementById("university").innerHTML = data.university;
        document.getElementById("bio").innerHTML = data.bio;
        document.getElementById("competition").innerHTML = data.competition;
        document.getElementById("ability").innerHTML = data.ability; 
    });

    fetch('https://dummyjson.com/products/search?q=phone')
    .then(res => {
        return res.json();
    })
    .then(data => {
        document.getElementById("name_p").innerText = data.products[0].title;
        document.getElementById("price_p").innerHTML = data.products[0].price;
        document.getElementById("stock_p").innerHTML = data.products[0].stock;
    });}