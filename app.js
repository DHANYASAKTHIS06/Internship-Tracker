var cfg = {
  databaseURL: "https://dhanyasakthi-c5e5a-default-rtdb.europe-west1.firebasedatabase.app/"
};
firebase.initializeApp(cfg);
var db = firebase.database();
var n = document.getElementById("name");
var b = document.getElementById("branch");
var y = document.getElementById("year");
var it = document.getElementById("intern");

var addBtn = document.getElementById("addBtn");
var loadBtn = document.getElementById("loadBtn");
var notice = document.getElementById("notice");
var title = document.getElementById("title");
var list = document.getElementById("list");

var cur = null;
function key() {
  var a = n.value.trim();
  var c = b.value.trim();
  var d = y.value.trim();
  if (!a || !c || !d) return "";
  return a.toLowerCase().replace(/\s+/g,"_") + "_" +
         c.toLowerCase().replace(/\s+/g,"_") + "_" + d;
}

function show(arr) {
  list.innerHTML = "";
  arr.forEach(function(v){
    var x = document.createElement("div");
    x.className = "cardItem";
    x.innerText = v;
    list.appendChild(x);
  });
}
function off() {
  if (cur) {
    cur.off();
    cur = null;
  }
}
function listen(k) {
  off();
  var r = db.ref("students/" + k + "/list");
  cur = r;
  r.on("value", function(s){
    var out = [];
    s.forEach(function(c){ out.push(c.val()); });
    show(out);
  });
}
loadBtn.onclick = function() {
  notice.textContent = "";
  var k = key();
  if (!k) {
    notice.textContent = "Enter all fields";
    return;
  }
  listen(k);
  title.textContent = "Loaded: " + n.value.trim();
};
addBtn.onclick = function() {
  notice.textContent = "";
  var k = key();
  var v = it.value.trim();
  if (!k) {
    notice.textContent = "Enter all fields";
    return;
  }
  if (!v) {
    notice.textContent = "Enter internship";
    return;
  }
  var r = db.ref("students/" + k + "/list");
  r.push(v).then(function(){
    notice.textContent = "Added";
    it.value = "";
    if (cur !== r) listen(k);
  });
};