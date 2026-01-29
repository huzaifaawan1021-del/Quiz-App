
let quizobj = [
    {
        question: "What is the full form of HTML?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Markup Language"
        ],
        correct: "Hyper Text Markup Language"
    },
    {
        question: "What is the full form of CSS?",
        options: [
            "Cascading Style Sheets",
            "Computer Style System",
            "Creative Style Sheet",
            "Colorful Style Sheet"
        ],
        correct: "Cascading Style Sheets"
    },
    {
        question: "JavaScript is a ___ language?",
        options: [
            "Markup",
            "Programming",
            "Styling",
            "Database"
        ],
        correct: "Programming"
    },
    {
        question: "What is the full form of HTML?",
        options: [
            "Hyper text markup language",
            "Styling language",
            "Programing language",
            "Structural language"
        ],
        correct: "Hyper text markup language"
    },
    {
        question: "What is the full form of CSS?",
        options: [
            "Cascading style sheet",
            "Hyper text markup language",
            "Programing language",
            "Controlling styling sheet"
        ],
        correct: "Cascading style sheet"
    },
 
    {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    correct: "CSS"
},
{
    question: "Which language is used to make web pages interactive?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    correct: "JavaScript"
},
{
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["link", "a", "href", "url"],
    correct: "a"
},
    {
        question: "Which CSS property is used to change text color?",
        options: [
            "font-style",
            "background-color",
            "text-color",
            "color"
        ],
        correct: "color"
    },
    {
        question: "Which JavaScript method is used to select an element by ID?",
        options: [
            "getElementById()",
            "querySelectorAll()",
            "getElementsByClass()",
            "selectById()"
        ],
        correct: "getElementById()"
    }

];

let currentIndex = 0;
let score = 0;

let questionEl = document.getElementById("question");
let optionsEl = document.getElementById("options");
let nextBtn = document.getElementById("next");


function sques(){
    questionEl.innerHTML = (currentIndex + 1 + "  . ")+ quizobj[currentIndex].question
            optionsEl.innerHTML = ""

     
    let opt = quizobj[currentIndex].options

    for (let i=0; i<opt.length; i++){
        let butt = document.createElement("button")
        butt.textContent = opt[i]
        optionsEl.appendChild(butt)
        butt.classList.add("but")
        butt.addEventListener("click",check)
    }
}

function check(op){
    let tar = op.target
    let inner = tar.textContent
    let correct = quizobj[currentIndex].correct
if (inner === correct){
    score++
    tar.classList.add("correct")
} else{
    tar.classList.add("incorrect")
}
}


function nextbut(){
    if(currentIndex < quizobj.length-1){
            currentIndex++
        sques()

        if (currentIndex === quizobj.length-1){
        nextBtn.innerHTML = "Submit"
    }
    } else{
        if(score < 5){
        alert(`Your score is ( ${quizobj.length} out of  ${score} )  "Poor!"` )
    } else if(score <= 8){
       alert(`Your score is ( ${quizobj.length} out of  ${score} ) "Keep It Up!"`)
    }  else if(score <= 10){
       alert(`Your score is ( ${quizobj.length} out of  ${score} ) "Excellent!"`)
    } 
}
}  
sques()
    


    