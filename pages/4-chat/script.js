// Emotional Realistic Chat Sequence JS

const chatSequence = [
  { type: "outgoing", text: "Disha... please meri baat sun lo.", delay: 2000 },
  { type: "incoming", text: "Mujhe kuch nahi sunna. Tumne phir se wahi kiya.", delay: 3500 },
  { type: "outgoing", text: "I know galti meri thi. Main maafi ke laayak nahi hoon...", delay: 2500 },
  { type: "outgoing", text: "Par please ek baar yaad karo humari pichli trip... tum kitni khush thi us din.", delay: 3000 },
  { type: "incoming", text: "Purani baatein yaad dila kar kya hoga ab?", delay: 4000 },
  { type: "outgoing", text: "Kyunki wo memories hi toh sab kuch hain! Tumhara wo bewakoofo ki tarah hasna, raat bhar baatein karna...", delay: 3500 },
  { type: "outgoing", text: "Tumhari wo muskurahat mere liye sab kuch hai. Main uske bina nahi reh sakta.", delay: 2500 },
  { type: "incoming", text: "Har baar tum galti karte ho aur main maaf kar deti hoon. Is baar hurt hua hai mujhe bohot.", delay: 5000 },
  { type: "outgoing", text: "Main promise karta hoon Disha, aage se kabhi aisa nahi hoga. Main khud ko badal dunga tumhare liye.", delay: 3500 },
  { type: "outgoing", text: "Bas ek aakhri mauka de do apne is idiot ko. I love you Disha... more than anything in this world. ❤️", delay: 3000 },
  { type: "incoming", text: "...I love you too idiot. Par aage se aisa bilkul mat karna. 🥺❤️", delay: 5500 }
];

let currentStep = 0;
const chatBody = document.getElementById("chat-messages");
const typingIndicator = document.getElementById("typing-indicator");
const statusIndicator = document.getElementById("status-indicator");

document.addEventListener("DOMContentLoaded", () => {
  // Hide particles to keep focus purely on the phone interaction
  try {
    if (parent && parent !== window) {
      parent.postMessage({ type: 'setParticleType', particleType: 'none' }, '*');
    }
  } catch (e) {}
  try {
    if (parent && typeof parent.setParticleType === 'function') {
      parent.setParticleType('none');
    }
  } catch (e) {
    console.warn('Could not set parent particle type:', e);
  }

  // Start the chat sequence slightly after the phone finishes sliding up
  setTimeout(playChat, 2000); 

  // Continue button setup
  document.getElementById("continue-btn").addEventListener("click", () => {
    safeNavigate('pages/5-timeline/index.html');
  });
});

function safeNavigate(targetUrl) {
  try {
    if (parent && parent !== window) {
      parent.postMessage({ type: 'nextPage', pageUrl: targetUrl }, '*');
    }
  } catch (e) {}
  try {
    if (parent && typeof parent.nextPage === 'function') {
      parent.nextPage(targetUrl);
      return;
    }
  } catch (e) {
    console.warn('Parent shell transition failed, navigating directly:', e);
  }
  const relativeUrl = targetUrl.replace('pages/', '../');
  window.location.href = relativeUrl;
}

function playChat() {
  if (currentStep >= chatSequence.length) {
    // Show next button beautifully
    setTimeout(() => {
      document.getElementById("next-action").classList.add("show");
    }, 1500);
    return;
  }
  
  const msg = chatSequence[currentStep];
  
  if (msg.type === "incoming") {
    // Simulate Disha typing (Realistic delay before typing indicator shows up)
    setTimeout(() => {
      statusIndicator.innerText = "typing...";
      statusIndicator.classList.add("typing");
      
      typingIndicator.style.display = "flex";
      chatBody.appendChild(typingIndicator); // push to bottom
      scrollToBottom();
      
      // Keep typing for the specified delay, then send message
      setTimeout(() => {
        typingIndicator.style.display = "none";
        statusIndicator.innerText = "online";
        statusIndicator.classList.remove("typing");
        
        addMessage(msg.text, msg.type);
        currentStep++;
        playChat();
      }, msg.delay);
      
    }, 500); // 500ms pause before she starts typing
    
  } else {
    // Boy (Outgoing) sends message
    setTimeout(() => {
      addMessage(msg.text, msg.type);
      currentStep++;
      playChat();
    }, msg.delay);
  }
}

function addMessage(text, type) {
  const div = document.createElement("div");
  div.className = `message ${type}`;
  
  const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  // Wrap text in span, append meta info right next to it so it floats nicely
  let contentHtml = `<span class="message-text">${text}</span>`;
  
  if (type === "outgoing") {
    contentHtml += `<span class="message-meta">${timeStr} <span class="ticks">✓✓</span></span>`;
  } else {
    contentHtml += `<span class="message-meta">${timeStr}</span>`;
  }
  
  div.innerHTML = contentHtml;
  chatBody.appendChild(div);
  
  // A slight delay in scroll to allow the bouncy entrance animation to register
  setTimeout(scrollToBottom, 50);
}

function scrollToBottom() {
  chatBody.scrollTo({
    top: chatBody.scrollHeight,
    behavior: "smooth"
  });
}
