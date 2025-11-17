let arr=[
    {
        team:'Chennai Super Kings',
        primary:'yellow',
        captain:'Ruturaj Gaikwad',
        winning_year:'2010',
        img:'./cski.jpg',
    },
    {
        team:'Mumbai Indians',
        primary:'Blue',
        captain:'Rohit Sharma',
        winning_year:'2015',
        img:'./mi.jpg',
    },
    {
        team:'Kolkata Knight Riders',
        primary:'Purple',
        captain:'Shreyas Iyer',
        winning_year:'2012',
        img:'./kkr.jpg',
    },
    {
        team:'Gujarat Titans',
        primary:'Turquoise',
        captain:'Hardik Pandya',
        winning_year:'2022',
        img:'./gujrat.titans.jpg',
    },
    {
        team:'Royal Challengers Bangalore',
        primary:'Red',
        captain:'Rajat Patidar',
        winning_year:'2025',
        img:'./rcb.jpg',
    },
];


let btn=document.querySelector('button');
let h1=document.querySelector('h1');
let cap=document.querySelector('#cap');
let year=document.querySelector('#year');
let wraper=document.querySelector('.wraper');
let bgimg=document.querySelector('#bg-img');


// here remeber dusri scissor rock wali game me direction function playgame bhi toh likh skta tha click ke aage right or nor?
btn.addEventListener('click',function(){



    let random=Math.floor(Math.random()*arr.length);
console.log(arr[random]);


let winner=arr[random];

console.log(winner.img);
h1.textContent=winner.team;
cap.textContent=winner.captain;
year.textContent=winner.winning_year;

//  cap.style.textColor = `${winner.primary}`;
//   year.style.Color = `${winner.primary}`;


 wraper.style.backgroundColor = `${winner.primary}`;

bgimg.style.backgroundImage = `url('${winner.img}')`;
bgimg.style.backgroundSize = "cover";
bgimg.style.backgroundPosition = "center";

});