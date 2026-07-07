// Selecting Elements

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const profileContainer = document.getElementById("profileContainer");
const repoContainer = document.getElementById("repoContainer");
const statusMessage = document.getElementById("statusMessage");


// Clear Results
function clearResults(){

    profileContainer.innerHTML="";
    repoContainer.innerHTML="";

}

// Search User
function searchUser(){

    let username = searchInput.value.trim();

    if(username==""){
        statusMessage.innerText="Please enter a username...";
        return;
    }

    fetchUserData(username);
}

// Fetch User Data

async function fetchUserData(username){

    clearResults();

    statusMessage.innerText="Loading...";

    try{
        // Get Profile

        let response = await fetch("https://api.github.com/users/" + username);

        if(response.status==404){

            throw new Error("User not found");

        }
        let user = await response.json();

        // Get Repositories

        let repoResponse = await fetch("https://api.github.com/users/" + username + "/repos");
        let repos = await repoResponse.json();

        // Display

        displayUserProfile(user);

        displayRepositories(repos);

        statusMessage.innerText="Showing results for " + username;

    }

    catch(error){

        statusMessage.innerText=error.message;

    }

}

// Display Profile

function displayUserProfile(user){

    let card=document.createElement("div");

    card.className="profile-card";

    card.innerHTML=`

    <img src="${user.avatar_url}">

    <h2>${user.name}</h2>

    <p>@${user.login}</p>

    <p>${user.bio || "No Bio"}</p>

    <p>Followers : ${user.followers}</p>

    <p>Following : ${user.following}</p>

    <p>Public Repos : ${user.public_repos}</p>

    <br>

    <a href="${user.html_url}" target="_blank">
    View Profile
    </a>

    `;

    profileContainer.appendChild(card);

}

// Display Repositories

function displayRepositories(repos){

    if(repos.length==0){

        repoContainer.innerHTML="<p>No repositories found.</p>";

        return;

    }

    for(let i=0;i<repos.length;i++){

        let repoCard=document.createElement("div");

        repoCard.className="repo-card";

        repoCard.innerHTML=`

        <h3>

        <a href="${repos[i].html_url}" target="_blank">

        ${repos[i].name}

        </a>

        </h3>

        <p>${repos[i].description || "No Description"}</p>

        <p>

        ⭐ ${repos[i].stargazers_count}

        </p>

        <p>

        Forks : ${repos[i].forks_count}

        </p>

        <span class="language">

        ${repos[i].language || "N/A"}

        </span>

        `;

        repoContainer.appendChild(repoCard);

    }

}

// Events

searchBtn.addEventListener("click",searchUser);

searchInput.addEventListener("keypress",function(event){

    if(event.key=="Enter"){

        searchUser();

    }

});