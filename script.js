document.addEventListener("DOMContentLoaded", function() {
    document.getElementById('colorSelect').addEventListener('change', function() {
        document.body.style.backgroundColor = this.value;
    });

    document.getElementById('nandCheckBtn').addEventListener('mouseover', function() {
        const a = parseInt(document.getElementById('inputA').value);
        const b = parseInt(document.getElementById('inputB').value);
        const userAns = parseInt(document.getElementById('userResult').value);
        
        const correctAns = (a === 1 && b === 1) ? 0 : 1;
        
        if (userAns === correctAns) {
            alert("Правильно!");
        } else {
            alert("Помилка!");
        }
    });

    document.getElementById('quizBtn').addEventListener('click', function() {
        if (document.getElementById('correctAnimal').checked) {
            alert("Правильно! Зайчик.");
        } else {
            alert("Неправильно.");
        }
    });

    document.getElementById('sumBtn').addEventListener('click', function() {
        const n1 = parseFloat(document.getElementById('num1').value) || 0;
        const n2 = parseFloat(document.getElementById('num2').value) || 0;
        const res = n1 + n2;
        
        document.getElementById('sumResult').value = res;
        alert("Сума: " + res);
    });

});