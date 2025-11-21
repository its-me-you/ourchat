// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyA_PqqW-yJcXXH_jGy28y3wy9nRyeRhhl0",
  authDomain: "our-presonal-chat.firebaseapp.com",
  databaseURL: "https://our-presonal-chat-default-rtdb.firebaseio.com",
  projectId: "our-presonal-chat",
  storageBucket: "our-presonal-chat.firebasestorage.app",
  messagingSenderId: "504471310602",
  appId: "1:504471310602:web:375bf4143653da67186af3",
  measurementId: "G-ZQBKEPKHEC"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Names
const myName = "bro";
const herName = "raa";

// Online presence
const onlineRef = db.ref("online/" + myName);
onlineRef.set(true);
onlineRef.onDisconnect().set(false);

db.ref("online/" + herName).on("value", snap => {
  const status = snap.val() ? "🟢 Online" : "⚪ Offline";
  document.getElementById("online-status").innerText = status;
});

// Send message
document.getElementById("sendBtn").addEventListener("click", () => {
  const text = document.getElementById("msg").value.trim();
  if (!text) return;

  db.ref("lovechat").push({
    name: myName,
    message: text,
    time: Date.now()
  });

  document.getElementById("msg").value = "";
});

// Receive messages
db.ref("lovechat").on("child_added", snap => {
  const data = snap.val();
  const box = document.createElement("div");
  box.classList.add("msg");
  box.innerHTML = `<strong>${data.name === myName ? "bro 💖" : "raa 💕"}</strong><br>${data.message}`;

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.classList.add("delete-btn");
  delBtn.innerText = "×";
  delBtn.onclick = () => snap.ref.remove();
  box.appendChild(delBtn);

  if (data.name === myName) box.classList.add("mine");
  else box.classList.add("hers");

  document.getElementById("messages").appendChild(box);
  document.getElementById("messages").scrollTop = 999999;
});