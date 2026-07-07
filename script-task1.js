const url = "https://jsonplaceholder.typicode.com/posts";

// Select Elements
const titleInput = document.getElementById("titleInput");
const bodyInput = document.getElementById("bodyInput");
const addBtn = document.getElementById("addBtn");
const refreshBtn = document.getElementById("refreshBtn");
const postsContainer = document.getElementById("postsContainer");
const statusMessage = document.getElementById("statusMessage");


//GET

async function fetchPosts() {

    try {
        let response = await fetch(url);
        let posts = await response.json();

        displayPosts(posts);

    } catch (error) {
        statusMessage.innerText = "Error loading posts.";
    }
}

function displayPosts(posts) {

    postsContainer.innerHTML = "";

    for (let i = 0; i < posts.length; i++) {
        let card = document.createElement("div");
        card.className = "post-card";
        card.innerHTML = `<h3>${posts[i].title}</h3>

            <p>${posts[i].body}</p>

            <small>ID : ${posts[i].id}</small><br><br>

            <button class="delete-btn" data-id="${posts[i].id}">Delete</button>`;

        postsContainer.appendChild(card);
    }

}

async function addPost() {

    let title = titleInput.value;
    let body = bodyInput.value;

    if (title == "" || body == "") {

        statusMessage.innerText = "Please fill all fields.";
        return;
    }

    let newPost = {title: title, body: body};

    try {

        let response = await fetch(url, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newPost)

        });

        let data = await response.json();

        statusMessage.innerText = "Post Added Successfully.";

        titleInput.value = "";
        bodyInput.value = "";

        fetchPosts();

    } catch (error) {

        statusMessage.innerText = "Cannot add post.";

    }

}


async function deletePost(id, card) {

    try {

        await fetch(url + "/" + id, {method: "DELETE"});

        card.remove();

        statusMessage.innerText = "Post Deleted.";

    } catch (error) {

        statusMessage.innerText = "Delete Failed.";

    }

}


addBtn.addEventListener("click", addPost);

refreshBtn.addEventListener("click", fetchPosts);


postsContainer.addEventListener("click", function (event) {

    if (event.target.classList.contains("delete-btn")) {

        let id = event.target.dataset.id;

        let card = event.target.parentElement;

        deletePost(id, card);

    }

});


fetchPosts();