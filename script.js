
// Array
let ticketCollection = []

// JS function
function booking() {

    // JS methods

    let fullname = document.getElementById("fullname").value
    let number = document.getElementById("number").value
    let selected = document.querySelector('input[name ="package"]:checked')

    //turnary statement
    let package = selected ? selected.value : ""

    // object
    let data = {
        fullname: fullname,
        number: number,
        package: package
    }

    ticketCollection.push(data)

    console.log(ticketCollection);

    document.getElementById("fullname").value = ""
    document.getElementById("number").value = ""

}