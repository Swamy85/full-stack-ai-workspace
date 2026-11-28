


//
function calculate(a, b, callback) {
    const result = a + b;

    console.log("Result calculated:", result);

    callback(result);
}

function display(result) {
    console.log("Final result:", result);
}

calculate(10, 20, display);








//