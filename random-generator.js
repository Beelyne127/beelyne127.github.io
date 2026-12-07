const memberImages = [
    "images/Ej.jpeg",
    "images/Fuma.jpeg",
    "images/Harua.jpeg",
    "images/Jo.jpeg",
    "images/K.jpeg",
    "images/Maki.jpeg",
    "images/Nicholas.jpeg",
    "images/Taki.jpeg",
    "images/Yuma.jpeg",
];

const infoOptions = document.getElementById("info-options");
const familiarNoButton = document.getElementById("familiarNo");
const familiarYesButton = document.getElementById("familiarYes");
const encouragingText = document.getElementById("encouragingText");

familiarNoButton.onclick = function () {
    encouragingText.textContent = "That's okay! Welcome to &TEAM and soon you will be a LUNÉ too!";
    infoOptions.hidden = false;
};

familiarYesButton.onclick = function () {
    encouragingText.textContent = "Awesome! Welcome back and hope you have fun!"
    infoOptions.hidden = true;
    showMemberInfo= false;
};


const memberImage = document.getElementById("member-img");
const memberPlaceholder = document.getElementById("member-placeholder");
const generateButton = document.getElementById("generate");

generateButton.onclick = function () {
    const randomNumber = Math.floor(Math.random() * memberImages.length);
    memberImage.src = memberImages[randomNumber];
    memberImage.hidden = false;
    memberPlaceholder.hidden = true;
if (showMemberInfo) {
    memberName.textContent = memberNames[randomNumber];
    memberInfoBox.textContent = memberInfo[randomNumber];
    memberNameLine.hidden = false;
    memberInfoBox.hidden = false;
} else {
    memberNameLine.hidden = true;
    memberInfoBox.hidden = true;
}
};

const memberNames = [
    "EJ",
    "Fuma",
    "Harua",
    "Jo",
    "K",
    "Maki",
    "Nicholas",
    "Taki",
    "Yuma"
];

const memberInfo = [
`Birth name: Byun Eui Joo
English name: Eli Byun 
Position: Leader 
Age: 24 
Birthday: 9/7/2002 
Sign: Virgo 
Nationality: Korean 
Color: blue  
Emoji: 🍊
Teamily: Ejee`, 

`Birth name: Murata Fuma
Position:  sub-leader 
Age: 28 
Birthday: 6/29/1998 
Sign: cancer 
Nationality: Japanese 
Color: pastel gray 
Emoji: 🦸
Teamily: Holon`,

`Birth name: Shigeta Harua
Age: 21 
Birthday: 5/1/2005 
Sign: taurus 
Nationality: Japanese
Color: pastel purple 
Emoji: 🐰
Teamily: Hapua`,

`Birth name: Asakura Jo 
Age: 22
Birthday: 7/8/2004
Sign: cancer 
Nationality: Japanese 
Color: pastel orange 
Emoji: 🍚
Teamily: Lejo`,

`Birth name : Koga Yudai 
Position : Performance leader, center 
Age : 29 
Birthday : 10/21/1997 
Sign : libra 
Nationality : Japanese 
Color : green 
Emoji : 👑
Teamily : Mochamaru`,

`Birth name: Riki Wilhelm Mauß
Position: Maknae (youngest) 
Age: 20
Birthday: 2/17/2006 
Sign: aquarius 
Nationality: Japanese-German 
Color: pink red 
Emoji: 🐶
Teamily: Schammy`,


`Birth name: Wang Yixiang
English name: Nicholas Wang
Age: 24 
Birthday: 7/9/2002 
Sign: cancer 
Nationality: Taiwanese 
Color: pink 
Emoji: 🍓 
Teamily: Huhhbu`,

`Birth name: Takayama Riki
Age: 21 
Birthday: 5/4/2005
Sign: taurus 
Nationality: Japanese 
Color: pastel green 
Emoji: 🐣
Teamily: Taki`,

`Birth name: Nakakita Yuma 
Age: 22
Birthday: 2/7/2004
Sign: Aquarius
Nationality: Japanese
Color: blue 
Emoji: 🐱
Teamily: Miel`,
];

const memberInfoBox = document.getElementById("memberInfo");
const memberNameLine = document.getElementById("memberNameLine");
const memberName = document.getElementById("memberName");
const infoYesButton = document.getElementById("infoYes");
const infoNoButton = document.getElementById("infoNo");
const infoEncouragingText = document.getElementById("infoEncouragingText");
let showMemberInfo = false;

infoYesButton.onclick = function () {
    infoEncouragingText.textContent = "Sounds good, you are welcome to continue!";
    showMemberInfo = true;
};

infoNoButton.onclick = function () {
    infoEncouragingText.textContent = "You're a pro! You are welcome to continue!";
    showMemberInfo = false;
};

