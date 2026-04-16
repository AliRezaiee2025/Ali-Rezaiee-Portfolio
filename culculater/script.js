




function appendToDisplay(value) {
    console.log("Clicked:", value);
    
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculateResult() {
    try {
        let expression =
        document.getElementById("display").value.replace(/x/g,'*');
        
        document.getElementById("display").value = eval(expression);
    } catch {
        document.getElementById("display").value = "خطا";  
    }
}