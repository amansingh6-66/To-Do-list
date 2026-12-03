function addTask() {
  var input = document.getElementById("taskInput");
  var text = input.value;

  if (text == "") {
    alert("Please write something first!");
    return;
  }

  var ul = document.getElementById("list");
  var li = document.createElement("li");

  // create span for text so we can strike it
  var span = document.createElement("span");
  span.innerText = text;
  span.onclick = function() {
    if(span.className == "done"){
        span.className = "";
    } else {
        span.className = "done";
    }
  }

  var delBtn = document.createElement("button");
  delBtn.innerText = "X";
  delBtn.className = "del-btn";
  delBtn.onclick = function() {
      ul.removeChild(li);
  }

  li.appendChild(span);
  li.appendChild(delBtn);
  ul.appendChild(li);

  // clear box
  input.value = "";
}