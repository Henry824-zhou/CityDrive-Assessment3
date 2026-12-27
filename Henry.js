const readline=require("readline");

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

//keep car kinds and daily prices
const cars=[
    {name:"Small car",price:45},
    {name:"Sedan",price:60},
    {name:"SUV",price:85},
    {name:"Luxury car",price:120},
    {name:"Van",price:100}
];

//keep the quantities of each kinds
let carQuantities=[];
let carIndex=0;

//keep renting days
let rentingDays=0;

//keep services' names and price
const services=[
    {name:"GPS navigation",price:10},
    {name:"Child seat",price:8},
    {name:"Insurance",price:15}
];

//keep the choices:1 for yes and 0 for no
let serviceChoices=[];
let serviceIndex=0

//keep the result
let carTotal=0;
let serviceTotal=0;
let discount=0;
let finalAmount=0

//keep payment and change
let paymentAmount = 0;
let changeAmount = 0;

//ask the quantity of this kind
function askCarQuantity() {
    if (carIndex < cars.length) {
        rl.question(
            `How many ${cars[carIndex].name}s?`,
            (answer)=>{
                const quantity=Number(answer);

                //check whether input is effective
                if(
                    answer.trim()===""||
                    !Number.isFinite(quantity)||
                    !Number.isInteger(quantity)||
                    quantity<0
                ){
                    console.log("Please enter a valid non-negative whole number.");
                    askCarQuantity();
                }else{
                    //keep the quantity of this kind
                    carQuantities.push(quantity);
                    
                    //ask next kind
                    carIndex++;
                    askCarQuantity();
                }
            }
        );
    }else{
        //ask renting days
        askRentingDays();
    }
}

//ask renting days
function askRentingDays(){
    rl.question("How many days do you want to rent?",(answer)=>{
        const days=Number(answer);

        //check whether input is effective
        if(
            answer.trim()===""||
            !Number.isFinite(days) ||
            !Number.isInteger(days) ||
            days <= 0
        ){
            console.log("Please enter a valid positive whole number of days.");
            askRentingDays();
        }else{
            rentingDays=days;

            //ask services
            askServiceChoice();
        }
    });
}

//ask services
function askServiceChoice() {
    if (serviceIndex < services.length) {
        rl.question(
            `Do you want ${services[serviceIndex].name}? (1=Yes, 0=No): `,
            (answer) => {
                const choice = Number(answer);

                // only accept 1 or 0
                if (choice !== 0 && choice !== 1) {
                    console.log("Please enter 1 for yes or 0 for no.");
                    askServiceChoice();
                } else {
                    // keep the choice
                    serviceChoices.push(choice);

                    // ask next service
                    serviceIndex++;
                    askServiceChoice();
                }
            }
        );
    } else {
        // calculate cost
        calculateCosts();
    }
}

// calculate car cost,service cost,discount and total cost
function calculateCosts() {
    // calculate car renting cost
    for (let i = 0; i < cars.length; i++) {
        const currentCarCost =
            carQuantities[i] * cars[i].price * rentingDays;

        carTotal = carTotal + currentCarCost;
    }

    // calculate service cost
    // serviceChoices[0] is GPS，[1] is child seat，[2] is insurance
    serviceTotal =
        serviceChoices[0] * services[0].price +
        serviceChoices[1] * services[1].price +
        serviceChoices[2] * services[2].price;

    // only when the total amount of vehicle rental reaches AUD 300, will a AUD 30 discount be applied
    if (carTotal >= 300) {
        discount = 30;
    }

    // calculate the final payable amount
    finalAmount = carTotal + serviceTotal - discount;

    // output reciept
    outputReceipt();
}

//output the receipt
function outputReceipt() {
    console.log("===== CITYDRIVE RENTAL RECEIPT =====");

    // output quantity,price,days and payment
    for (let i = 0; i < cars.length; i++) {
        const currentCarCost =
            carQuantities[i] * cars[i].price * rentingDays;

        console.log(
            `${cars[i].name}: ${carQuantities[i]} x $${cars[i].price} x ${rentingDays} days = $${currentCarCost}`
        );
    }

    console.log("");
    console.log("Additional Services:");

    // output service cost
    for (let i = 0; i < services.length; i++) {
        const currentServiceCost =
            serviceChoices[i] * services[i].price;

        console.log(`${services[i].name}: $${currentServiceCost}`);
    }

    console.log("");
    console.log("-----------------------------------");
    console.log(`Vehicle rental total: $${carTotal}`);
    console.log(`Additional services: $${serviceTotal}`);
    console.log(`Discount: $${discount}`);
    console.log(`Final amount: $${finalAmount}`);
    console.log("-----------------------------------");

    // ask payment
    askPayment();
}

// inquire about the payment amount; re-enter if the amount is insufficient
function askPayment() {
    rl.question("Enter payment amount: $", (answer) => {
        const payment = Number(answer);

        // check whether input effective
        if (
            answer.trim() === "" ||
            !Number.isFinite(payment) ||
            payment < 0
        ) {
            console.log("Please enter a valid payment amount.");
            askPayment();
        } else if (payment < finalAmount) {
            // payment is not enough and input again after prompt
            console.log("Payment is not enough. Please enter the amount again.");
            askPayment();
        } else {
            // payment is enough and calculate charge
            paymentAmount = payment;
            changeAmount = paymentAmount - finalAmount;

            console.log(`Payment received: $${paymentAmount}`);
            console.log(`Change: $${changeAmount}`);
            console.log("");
            console.log("Thank you for choosing CityDrive!");

            rl.close();
        }
    });
}

// start:display welcome and ask quantities
console.log("Welcome to CityDrive Car Rental!");
askCarQuantity();
