var studentName = prompt("Enter Your Name")
var studentNumber = prompt("Enter Serail Number")

var student = ["saad", "ubaid", "noman", "hanzala", "oqbah"]
var serialNumber = [223, 544, 655, 898, 544]

var found = "false"

for(var a = 0, i = 0; a< (serialNumber.length , student.length); a++){
    if(studentNumber == serialNumber[a] && studentName == student[a]){
        console.log("Allow");
        found = "true"
        alert("Welcome")
        break
    }
}
if(found == "false"){
    console.log("Not Allow");
    alert("Not Enter In Class")
    
}