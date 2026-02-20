// Chat Bot Elements
const chatHeader = document.getElementById('chat-header');
const chatBody = document.getElementById('chat-body');
const chatSend = document.getElementById('chat-send');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');
const chatToggle = document.getElementById('chat-toggle');

// Toggle chat window
chatHeader.addEventListener('click', () => {
  const isVisible = chatBody.style.display !== 'none';
  chatBody.style.display = isVisible ? 'none' : 'flex';
  chatToggle.textContent = isVisible ? '+' : '−';
});

// Send chat on click or Enter
chatSend.addEventListener('click', sendChat);
chatInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') sendChat();
});

// Service and pricing data
const services = {
  'printing': {
    'print full colored': '₱15',
    'document b/w': '₱10',
    'scan and send to email': '₱25',
    'a4 size sticker': '₱55-70'
  },
  'laminate': {
    'a4 size 250gsm': '₱100',
    'a4 size 100gsm': '₱70',
    'id size': '₱30'
  },
  'photocopy': {
    'black & white': '₱3',
    'colored': '₱5',
    'full colored': '₱10'
  },
  'rush id': {
    '1x1 8pc set': '₱50',
    '2x2 4pc set': '₱50',
    'mix 1x1 4pc & 2x2 3pc': '₱50',
    'asa id 1.5x2.7 2pc': '₱50'
  },
  'typing job': {
    'resume': '₱50',
    'application letter': '₱50',
    'others': '₱25-50'
  },
  'customize items': {
    'name tag': '₱55',
    'customize notebook': '₱120',
    'customize calendar': '₱150',
    'customize ref magnet': '₱29',
    'customize keychain': '₱45',
    'others': '₱100-250'
  },
  'photo develop': {
    'polaroid instaxinspired': '₱30',
    'wallet size 3pc set': '₱15',
    '3r 3.5x5': '₱25',
    '4r 4x6': '₱45',
    '5r 5x7': '₱55',
    '6r 6x8': '₱65',
    '8r 8x10': '₱80',
    'a4 size': '₱90',
    'sintra board a4 size': '₱180',
    'sintra board a3 size': '₱300'
  },
  'online assistance': {
    'tin id': '₱150',
    'passport appointment': '₱1150',
    'psa document': '₱450',
    'phil health registration': '₱250',
    'pag-ibig registration & verification': '₱250',
    'nbi clearance': '₱250',
    'police clearance': '₱250',
    'prc': '₱150-1150'
  }
};

// AI Response Generator
function getAIResponse(userMessage) {
  const message = userMessage.toLowerCase().trim();
  
  // Greetings
  if (message.match(/hi|hello|hey|good morning|good afternoon|good evening/)) {
    return "Hello! 👋 Welcome to Patun-an Digital Printing Services! How can I assist you today?";
  }
  
  // Pricing questions
  if (message.match(/price|cost|how much|pricing|rate|rates/)) {
    if (message.match(/print|printing/)) {
      return "Here are our printing prices:\n• Print full colored: ₱15\n• Document B/W: ₱10\n• Scan and send to email: ₱25\n• A4 size Sticker: ₱55-70\n\nWould you like to know about other services?";
    } else if (message.match(/laminate/)) {
      return "Laminate prices:\n• A4 size 250gsm: ₱100\n• A4 size 100gsm: ₱70\n• ID size: ₱30";
    } else if (message.match(/photocopy/)) {
      return "Photocopy prices:\n• Black & White: ₱3\n• Colored: ₱5\n• Full Colored: ₱10";
    } else if (message.match(/id|rush/)) {
      return "Rush ID prices:\n• 1x1 8pc set: ₱50\n• 2x2 4pc set: ₱50\n• Mix 1x1 4pc & 2x2 3pc: ₱50\n• ASA ID 1.5x2.7 2pc: ₱50";
    } else if (message.match(/photo|develop/)) {
      return "Photo development prices:\n• Polaroid InstaxInspired: ₱30\n• Wallet size 3pc set: ₱15\n• 3R (3.5x5): ₱25\n• 4R (4x6): ₱45\n• 5R (5x7): ₱55\n• 6R (6x8): ₱65\n• 8R (8x10): ₱80\n• A4 size: ₱90";
    } else {
      return "We offer various services! You can ask about:\n• Printing Services\n• Laminate\n• Photocopy\n• Rush ID\n• Typing Job\n• Customize Items\n• Photo Develop\n• Online Assistance\n\nWhat service are you interested in?";
    }
  }
  
  // Service availability
  if (message.match(/what services|what do you offer|services|offer/)) {
    return "We offer:\n🖨 Printing Services\n📄 Laminate\n📚 Photocopy\n🪪 Rush ID\n⌨ Typing Job\n📦 Customize Items\n🖼️ Photo Develop\n🌐 Online Assistance\n\nWhich one interests you?";
  }
  
  // Contact information
  if (message.match(/contact|phone|email|facebook|reach|where|location|address/)) {
    return "You can reach us at:\n📘 Facebook: Patun-an Digital Services\n📧 Email: intapanf@gmail.com\n📞 Phone: +63 994 2646 711\n\nFeel free to contact us for orders or inquiries!";
  }
  
  // Order placement
  if (message.match(/order|place order|buy|purchase|how to order/)) {
    return "To place an order, you can:\n1. Contact us via Facebook: Patun-an Digital Services\n2. Email us at: intapanf@gmail.com\n3. Call us at: +63 994 2646 711\n\nWe'll be happy to assist you with your order!";
  }
  
  // Hours/availability
  if (message.match(/hours|open|when|available|time/)) {
    return "For our business hours and availability, please contact us directly:\n📞 Phone: +63 994 2646 711\n📘 Facebook: Patun-an Digital Services\n\nWe'll be happy to assist you!";
  }
  
  // Help
  if (message.match(/help|assist|support/)) {
    return "I'm here to help! I can answer questions about:\n• Service prices\n• Available services\n• Contact information\n• How to place orders\n\nWhat would you like to know?";
  }
  
  // Thank you
  if (message.match(/thank|thanks|appreciate/)) {
    return "You're welcome! 😊 Is there anything else I can help you with?";
  }
  
  // Check for specific service mentions
  for (const [serviceName, servicePrices] of Object.entries(services)) {
    if (message.includes(serviceName)) {
      const priceList = Object.entries(servicePrices)
        .map(([item, price]) => `• ${item.charAt(0).toUpperCase() + item.slice(1)}: ${price}`)
        .join('\n');
      return `Here are the prices for ${serviceName}:\n${priceList}\n\nNeed more information?`;
    }
  }
  
  // Default response
  return "I'm here to help with Patun-an Digital Printing Services! 😊\n\nYou can ask me about:\n• Service prices\n• Available services\n• Contact information\n• How to place orders\n\nWhat would you like to know?";
}

// Send chat message
async function sendChat() {
  const userMessage = chatInput.value.trim();
  if (!userMessage) return;

  // Display user message
  chatMessages.innerHTML += `<div class="chat-user"><b>You:</b> ${userMessage}</div>`;
  chatInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Show typing indicator
  const typingIndicator = document.createElement('div');
  typingIndicator.className = 'chat-bot';
  typingIndicator.innerHTML = '<b>AI:</b> <em>Typing...</em>';
  chatMessages.appendChild(typingIndicator);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Simulate AI thinking delay for better UX
  setTimeout(() => {
    // Remove typing indicator
    typingIndicator.remove();
    
    // Get AI response
    const botResponse = getAIResponse(userMessage);
    
    // Display bot response (preserve line breaks)
    const formattedResponse = botResponse.replace(/\n/g, '<br>');
    chatMessages.innerHTML += `<div class="chat-bot"><b>AI:</b> ${formattedResponse}</div>`;
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 800);
}
