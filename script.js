// =======================
// FADE ANIMATION
// =======================

const fadeElements = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {

  fadeElements.forEach((el) => {

    const top = el.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){
      el.classList.add("show");
    }

  });

});

// =======================
// GUEST BOOK CRUD
// =======================

const guestForm = document.getElementById("guestForm");
const nameInput = document.getElementById("name");
const messageInput = document.getElementById("message");
const commentList = document.getElementById("commentList");

let comments =
  JSON.parse(localStorage.getItem("comments")) || [];

let editIndex = null;

// =======================
// DISPLAY COMMENTS
// =======================

function displayComments(){

  commentList.innerHTML = "";

  if(comments.length === 0){

    commentList.innerHTML = `
      <p style="text-align:center;opacity:0.7;">
        Belum ada komentar.
      </p>
    `;

    return;
  }

  comments.forEach((comment, index) => {

    const commentBox = document.createElement("div");

    commentBox.classList.add("comment");

    commentBox.innerHTML = `

      <h3>${comment.name}</h3>

      <small>${comment.time}</small>

      <p>${comment.message}</p>

      <div class="comment-buttons">

        <button
          class="edit-btn"
          onclick="editComment(${index})"
        >
          ✏️ Edit
        </button>

        <button
          class="delete-btn"
          onclick="deleteComment(${index})"
        >
          🗑 Delete
        </button>

      </div>

    `;

    commentList.appendChild(commentBox);

  });

}

// =======================
// SUBMIT
// =======================

guestForm.addEventListener("submit", function(e){

  e.preventDefault();

  const newComment = {

    name: nameInput.value,
    message: messageInput.value,
    time: new Date().toLocaleString()

  };

  if(editIndex === null){

    comments.push(newComment);

  } else {

    comments[editIndex] = newComment;

    editIndex = null;

    document.getElementById("submitBtn")
      .textContent = "Submit";

  }

  localStorage.setItem(
    "comments",
    JSON.stringify(comments)
  );

  guestForm.reset();

  displayComments();

});

// =======================
// EDIT
// =======================

function editComment(index){

  nameInput.value = comments[index].name;

  messageInput.value = comments[index].message;

  editIndex = index;

  document.getElementById("submitBtn")
    .textContent = "Update";

}

// =======================
// DELETE
// =======================

function deleteComment(index){

  comments.splice(index, 1);

  localStorage.setItem(
    "comments",
    JSON.stringify(comments)
  );

  displayComments();

}

// =======================
// LOAD COMMENTS
// =======================

displayComments();