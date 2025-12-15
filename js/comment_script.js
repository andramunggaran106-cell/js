const commentInput = document.getElementById("commentInput");
const submitComment = document.getElementById("submitComment");
const commentList = document.getElementById("commentList");
const errorComment = document.getElementById("errorComment");

submitComment.addEventListener("click", function () {
  const text = commentInput.value.trim();
  errorComment.textContent = "";

  if (text.length < 5) {
    errorComment.textContent = "Komentar harus minimal 5 karakter.";
    return;
  }

  const commentItem = document.createElement("div");
  commentItem.classList.add("comment-item");

  const p = document.createElement("p");
  p.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Hapus";
  deleteBtn.style.marginLeft = "10px";

  deleteBtn.addEventListener("click", function () {
    commentList.removeChild(commentItem);
  });

  commentItem.appendChild(p);
  commentItem.appendChild(deleteBtn);

  commentList.appendChild(commentItem);

  commentInput.value = "";
});
