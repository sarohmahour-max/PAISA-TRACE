const nameForm=document.getElementById("nameForm");
const saveName= document.getElementById("saveName");
const username = document.getElementById("username");
const nameInput =document.getElementById("nameInput");
const savedName= localStorage.getItem("username");
if(savedName) {
    username.textContent=savedName;
    nameForm.style.display="none";
}


saveName.addEventListener("click",function(){

    const name = nameInput.value.trim();

    if (name !=="") {
        username.textContent =name;
        localStorage.setItem("username",name);

        nameForm.style.display="none";
    }
});
//MONEY SUMMARY

//get saved transactions
let transactions =JSON.parse(localStorage.getItem("transactions")) || [];

//get summary elements
const totalBalance =document.getElementById("totalBalance");
const totalIncome =document.getElementById("totalIncome");
const totalExpense =document.getElementById("totalExpense");
//calculate and display summary
function updateSummary() {
    let income = 0;
    let expense =0;
    transactions.forEach(function(transaction) {
        if(transaction.type==="income") {
            income += transaction.amount;
        }
        else if (transaction.type === "expense"){
            expense += transaction.amount;
        }
    });
    totalIncome.textContent ="$"+income;
    totalExpense.textContent="$"+expense;
    totalBalance.textContent="$"+(income-expense);

}
updateSummary();
// spending analysis  pie-chart

// create an empty object to store total expense category-wise
let expenseCategories ={};
//go through all saved transactions one by one 
transactions.forEach(function(transactions) {
    //check whether the transaction is an expense
    if(transactions.type ==="expense"){
        //check if this expense category already exists
        if(expenseCategories[transactions.category]) {
            // if it exists, add the new amount to its previous total
            expenseCategories[transactions.category] +=Number(transactions.amount);
        }else{
            // if it dosen't exist, create a new category with this amount
            expenseCategories[transactions.category]=Number(transactions.amount);

        }
    }
}
);
// get the canvas element from html where the pie chart will appear
const expenseCanvas = document.getElementById("expenseChart");
// check whether the canvas exists and  chart.js has loaded
if (expenseCanvas && typeof Chart !== "undefined"){
    // create a new pie chart
    new Chart(expenseCanvas,{
        // set the chart type to pie
        type: "pie",
        // provide category names and their total expense amounts
        data: {
            labels: Object.keys(expenseCategories),
            datasets:[{
                data:Object.values(expenseCategories),
                // assign differnt colours to expense categories
                backgroundColor :[
                    "#8b7cf6",
                    "#55c2a3",
                    "#f5b85c",
                    "#e879a9",
                    "#6ca6e8",
                    "#e47c70"
                ],
                // set the thickness and colour of chart borders
                borderWidth:2,
                borderColor:"#20243b"

            }]
        },
        // customize the appearance of the chart
        options: {
            responsive:true,
            //  keep the chart inside its container
            maintainAspectRatio: false,
            plugins:{
                legend:{
                    //display category names below the chart
                    position:"bottom",
                    labels:{
                        color:"#080101",
                        padding:15
                    }

                }
            }

        }
    });
}
//income vs expense bar graph
// create variable to store income and expwnse 
let totalIncomeAmount = 0;
let totalExpenseAmount = 0;
//go through all saved transactions
transactions.forEach(function(transaction){
    // calculate total income
    if (transaction.type === "income"){
        totalIncomeAmount += Number(transaction.amount);

    
    }
    else if (transaction.type ==="expense"){
        totalExpenseAmount += Number(transaction.amount);
    }
}
);
// get the canvas element from html
const comparisonCanvas = document.getElementById("incomeExpenseChart");
// create the canvas element from bar graph
if (comparisonCanvas && typeof Chart !== "undefined"){
    console.log("bar graph started!");
    new Chart(comparisonCanvas, {

    //set graph type
        type:"bar",

    //graphdata
        data:{

        // name shown below the bars
            labels:["Income","expense"
        ],
            datasets:[{

            // amounts calculated from transactions 
                 data :[
                    totalIncomeAmount,
                    totalExpenseAmount
                ],
            
                backgroundColor :[
                    "#62e498",
                    "#eb5a5a"
                ],
                borderRadius:8,


            }]
        },

    //customize graph appearence
        options:{
            responsive:true,
            maintainAspectRatio:false,
            plugins:{
            //hide the default lagend
                legend:{
                    display:false
                }
            },

        //customize graph axes
            scales:{
                x:{
                    ticks:{
                        color:"#080404"
                    },
                    grid:{
                        display:false
                    }
                },
                y:{
                    beginAtZero:true,
                    ticks:{
                        color:"#0e0b0b"
                    }
                }
            }
        }
    
    });
}


