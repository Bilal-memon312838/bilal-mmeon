// {
//     let a = prompt("Enter Your Number")
//     if(a%2==0){
//         console.log("Even");
//     }
//     else{console.log("odd");}
// }
// let num = prompt("Enter your First Name");
// document.write(num)
let num = Number(prompt("Enter Your age"))
if(isNaN(num) || num=="")
    document.write("INDEFIND")
else if(num>=18 && num<30){
    document.write("Please Vote")
}
else if(num>=40 && num<60){
    document.write("Please Ap Be VoteDea do Please")
}
else{
    document.write("Cnic Check Karo")
}
