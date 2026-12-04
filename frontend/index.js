var users=[
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png",
    }
    ,
    {
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png", 
    }]
var curid=0;

function toggleUser(){
    curid=(curid+1)% users.length;

    var userimg=document.getElementById("user-image");
    var username=document.getElementById("user-name");
    var usergender=document.getElementById("user-gender");
    userimg.src=users[curid].image;
    username.innerHTML=users[curid].name;
    usergender.innerHTML=users[curid].gender;
}   
    


function randomUser() {

    fetch("https://randomuser.me/api/")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            var userImage = document.getElementById("user-image");
            var userName = document.getElementById("user-name");
            var userGender = document.getElementById("user-gender");

            userImage.src = data.results[0].picture.large;
            userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;
        })
        .catch(function(err) {
            console.log(err);
        });
    }
        function myrandomUser() {

    fetch("/api/users/randomuser")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            var userImage = document.getElementById("user-image");
            var userName = document.getElementById("user-name");
            var userGender = document.getElementById("user-gender");

            userImage.src = data.image;
        
            userName.innerHTML = data.name;
            userGender.innerHTML = data.gender;
        })
        .catch(function(err) {
            console.log(err);
        });
}

