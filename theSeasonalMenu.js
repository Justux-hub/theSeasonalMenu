// Assignment 2: The Seasonal Menu

//Declare the day variable
let day = "Friday"; 


let isMember = true;

//Switch statement to check the day
switch (day) {
  
  case "Monday":
    console.log("Monday Special: 50% off Espresso!");
    break;
  
  case "Wednesday":
    console.log("Wednesday Special: Buy one pastry, get one free!");
    break;
  
  case "Friday":
    console.log("Friday Special: Free cookie with every latte!");
    
    //message for members
    if (isMember) {
      console.log("Bonus for members: Double loyalty points!");
    }
    break;
  
  case "Saturday":
  case "Sunday": 
    console.log("Weekend Special: All-day Brunch Menu!");
    break;
  
  default: 
    console.log("Just our regular delicious menu today!");
    break;
}