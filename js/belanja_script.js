let shoppingList = [];

function renderList() {
  const listElement = document.getElementById("itemsBelanja");
  listElement.innerHTML = "";

  for (let i = 0; i < shoppingList.length; i++) {
    const li = document.createElement("li");
    li.textContent = shoppingList[i];
    listElement.appendChild(li);
  }

  document.getElementById("jumlahItem").innerHTML =
    "Jumlah item: " + shoppingList.length;
}

function tambahItem() {
  const input = document.getElementById("newItem");
  const newItem = input.value.trim();

  if (newItem !== "") {
    shoppingList.push(newItem);
    input.value = "";
  }

  renderList();
}

function hapusItemTerakhir() {
  if (shoppingList.length > 0) {
    shoppingList.pop();
  }

  renderList();
}

renderList();
