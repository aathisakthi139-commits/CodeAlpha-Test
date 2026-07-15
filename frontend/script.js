let posts = [];
let following = false;

function addPost() {
    const username = document.getElementById("username").value;
    const postText = document.getElementById("postText").value;

    if (username === "" || postText === "") {
        alert("Please enter your name and post.");
        return;
    }

    const post = {
        username: username,
        text: postText,
        likes: 0,
        comments: []
    };

    posts.unshift(post);

    document.getElementById("postText").value = "";

    displayPosts();
}

function displayPosts() {

    let output = "";

    posts.forEach((post, index) => {

        output += `
        <div class="post">
            <h3>${post.username}</h3>

            <p>${post.text}</p>

            <div class="actions">
                <button onclick="likePost(${index})">
                    ❤️ Like (${post.likes})
                </button>

                <button onclick="followUser()">
                    ${following ? "Following" : "Follow"}
                </button>
            </div>

            <input
                type="text"
                id="comment${index}"
                class="comment-box"
                placeholder="Write a comment">

            <button onclick="addComment(${index})">
                Comment
            </button>

            <div id="comments${index}">
                ${post.comments.map(c => `<div class="comment">${c}</div>`).join("")}
            </div>

        </div>
        `;
    });

    document.getElementById("posts").innerHTML = output;
}

function likePost(index) {
    posts[index].likes++;
    displayPosts();
}

function addComment(index) {

    let comment = document.getElementById("comment" + index).value;

    if (comment !== "") {
        posts[index].comments.push(comment);
        displayPosts();
    }
}

function followUser() {
    following = !following;
    displayPosts();
}