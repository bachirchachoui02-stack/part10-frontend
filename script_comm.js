
const mockContacts = [
    { id: 1, name: "Prof. Bouramoul (Admin)", role: "Organizer", status: "Online", lastMsg: "Please check the updated schedule." },
    { id: 2, name: "Dr. Sarah Benali", role: "Scientific Comm.", status: "Away", lastMsg: "The evaluation for #101 is done." },
    { id: 3, name: "Technical Support", role: "Support", status: "Online", lastMsg: "How can I help you?" }
];

const mockChatHistory = {
    1: [
        { type: "received", text: "Hello mr.bachir , welcome to the platform." },
        { type: "sent", text: "Thank you Professor. I have a question about the room allocation." },
        { type: "received", text: "Please check the updated schedule, I just sent a broadcast." }
    ],
    2: [
        { type: "sent", text: "Hi Sarah, have you finished reviewing the paper on AI?" },
        { type: "received", text: "Yes, The evaluation for #101 is done. I marked it as Accepted." }
    ]
};

const mockNotifications = [
    { id: 1, type: "success", title: "Paper Accepted", text: "Your submission 'AI in Health' has been accepted.", time: "2 hours ago" },
    { id: 2, type: "alert", title: "Program Change", text: "The opening ceremony has been moved to Room B.", time: "1 day ago" }
];


let activeChatId = null;


const contactsList = document.getElementById('contactsList');
const chatBody = document.getElementById('chatBody');
const chatHeader = document.getElementById('chatHeader');
const msgInput = document.getElementById('msgInput');
const sendBtn = document.getElementById('sendBtn');
const notifList = document.getElementById('notifList');
const notifCount = document.getElementById('notifCount');


window.onload = () => {
    renderContacts();
    renderNotifications();
};


function switchTab(tabName) {
   
    document.getElementById('view-inbox').classList.add('hidden');
    document.getElementById('view-notifications').classList.add('hidden');
    document.getElementById('view-broadcast').classList.add('hidden');

   
    document.getElementById('btn-inbox').classList.remove('active');
    document.getElementById('btn-notifications').classList.remove('active');
    document.getElementById('btn-broadcast').classList.remove('active');

  
    document.getElementById(`view-${tabName}`).classList.remove('hidden');
    document.getElementById(`btn-${tabName}`).classList.add('active');
}


function renderContacts() {
    contactsList.innerHTML = '';
    mockContacts.forEach(contact => {
        const div = document.createElement('div');
        div.className = `contact-item ${activeChatId === contact.id ? 'active' : ''}`;
        div.onclick = () => loadChat(contact.id);
        div.innerHTML = `
            <h4>${contact.name}</h4>
            <p>${contact.lastMsg}</p>
        `;
        contactsList.appendChild(div);
    });
}

function loadChat(id) {
    activeChatId = id;
    renderContacts(); 

    const contact = mockContacts.find(c => c.id === id);
    const messages = mockChatHistory[id] || [];

   
    chatHeader.innerHTML = `
        <h3>${contact.name}</h3>
        <span class="status-txt"><i class="fa-solid fa-circle" style="font-size:10px"></i> ${contact.status}</span>
    `;

    
    msgInput.disabled = false;
    sendBtn.disabled = false;
    msgInput.focus();

    
    chatBody.innerHTML = '';
    if(messages.length === 0) {
        chatBody.innerHTML = '<div class="empty-state"><p>No messages yet.</p></div>';
    } else {
        messages.forEach(msg => {
            const bubble = document.createElement('div');
            bubble.className = `msg ${msg.type}`;
            bubble.innerText = msg.text;
            chatBody.appendChild(bubble);
        });
    }
    scrollToBottom();
}

function sendMessage() {
    const text = msgInput.value.trim();// Get message text
    if (!text || !activeChatId) return;// Do nothing if empty or no active chat

    
    if (!mockChatHistory[activeChatId]) mockChatHistory[activeChatId] = [];// Initialize chat history if not present
    mockChatHistory[activeChatId].push({ type: "sent", text: text });// Add to history

   
    const bubble = document.createElement('div');// Create message bubble
    bubble.className = `msg sent`;// Sent message class
    bubble.innerText = text;
    chatBody.appendChild(bubble);

    msgInput.value = '';
    scrollToBottom();
}


msgInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

function scrollToBottom() {
    chatBody.scrollTop = chatBody.scrollHeight;
}


function renderNotifications() {
    notifList.innerHTML = '';// Clear existing notifications
    notifCount.innerText = mockNotifications.length;

    mockNotifications.forEach(notif => {
        const card = document.createElement('div');
        card.className = `notif-card type-${notif.type}`;
        card.innerHTML = `
            <h4>${notif.title}</h4>
            <p>${notif.text}</p>
            <small>${notif.time}</small>
        `;
        notifList.appendChild(card);
    });
}