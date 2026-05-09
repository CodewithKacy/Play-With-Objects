//making a player profile so i can practice objects in js//
var playerProfile = {
 name: "kacy",
 score: 0,
 position: true,

increaseScore: function (scoreLine) {
  this.score = scoreLine + this.score;
},

updateName: function (newName) {
    this.name = newName;
},

checkStatus: function () {
    if(this.position === true){
        alert("player is active");
    
} else {
     alert("player is inactive");
}

}
}
playerProfile.increaseScore(15);
alert(playerProfile.score);


