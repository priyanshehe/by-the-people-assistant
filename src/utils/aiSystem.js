export const generateAIResponse = (userMessage, currentLocation) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const msgLower = userMessage.toLowerCase();
      let response = "";
      
      const isELI5 = msgLower.includes("eli5") || msgLower.includes("explain like") || msgLower.includes("simple");
      const locationContext = currentLocation ? ` in **${currentLocation}**` : '';
      const locationPrompt = currentLocation ? '' : '\n\n*(Tip: Set your location above so I can give you exact dates and booth details!)*';

      // Quick Action: Election Timeline
      if (msgLower.includes("election timeline") || msgLower.includes("when are") || msgLower.includes("date") || msgLower.includes("show timeline")) {
        if (isELI5) {
          response = `Here is the simple timeline${locationContext}! 🗓️\n\n1. **Getting Ready**: March 15 (They announce the rules)\n2. **People Sign Up**: March 22 (Leaders say "I want to run!")\n3. **Voting Day**: April 19 (You go and press the button!)\n4. **Results**: June 4 (We find out who won!)\n\nIt's like a big school project with deadlines!`;
        } else {
          response = `I'm so glad you're looking into this! Being aware of the dates is a powerful first step${locationContext}. 🌟\n\nHere is the official election timeline:\n\n1. **Notification Date**: March 15, 2026\n2. **Last Date for Nominations**: March 22, 2026\n3. **Date of Polling**: April 19, 2026\n4. **Counting of Votes**: June 4, 2026\n\n**Next Step**: Please mark your calendar! You can verify your name on the electoral roll anytime at https://voters.eci.gov.in.${locationPrompt}`;
        }
      }
      
      // Quick Action: How to Register
      else if (msgLower.includes("how to register") || msgLower.includes("register to vote")) {
        if (isELI5) {
          response = `Registering to vote is super easy! Think of it like getting a special ID card for a club. 🎫\n\n1. Go to the Voter Helpline App on a phone.\n2. Fill out **Form 6** (it just asks your name and age).\n3. Upload a photo of your ID.\n4. Wait for your cool new Voter ID to arrive in the mail!\n\nYou're taking a great step towards helping your country!`;
        } else {
          response = `Nice! You're taking your first step toward voting 🗳️. Registering is simpler than you might think${locationContext}:\n\n1. Visit the **Voters' Services Portal**.\n2. Select and fill out **Form 6** for new voter registration.\n3. Upload a valid proof of age and proof of address.\n4. Submit! You'll receive a reference number to easily track your application.\n\n**Next Step**: Go to the official voter portal and apply right here: https://voters.eci.gov.in${locationPrompt}`;
        }
      }
      
      // Quick Action: How to Vote
      else if (msgLower.includes("how to vote") || msgLower.includes("voting process") || msgLower.includes("where do i vote")) {
        if (isELI5) {
          response = `Voting is just like taking a quick multiple-choice test! 📝\n\n1. Go to your local voting building.\n2. Show the nice officer your ID card.\n3. Get a cool little ink mark on your finger.\n4. Walk to the secret machine and press the blue button next to the symbol you like best.\n5. You did it! You helped pick a leader!`;
        } else {
          response = `I love this question. Voting is a beautiful right and a very secure process${locationContext}. Here is exactly what happens on Election Day:\n\n1. **Find your Polling Booth**: Look up your exact booth online before heading out.\n2. **Verify ID**: Show your valid ID (like EPIC or Aadhaar) to the First Polling Officer.\n3. **Get Inked**: The Second Officer will mark your finger with ink and hand you a slip.\n4. **Cast your Vote**: Walk up to the EVM, and press the blue button next to your chosen candidate's symbol.\n5. **Verify**: Listen for the beep and check the VVPAT slip to ensure your vote was perfectly recorded.\n\n**Next Step**: Locate your exact polling booth right now at https://electoralsearch.eci.gov.in${locationPrompt}`;
        }
      }

      // Location context generic
      else if (msgLower.includes("my location") || msgLower.includes("where am i")) {
        if (currentLocation) {
          response = `You are currently searching for information specific to **${currentLocation}**. I'll make sure all my answers apply to your area! Let's get you ready for the elections.`;
        } else {
          response = "You haven't set a location yet! Please type your city or district in the box above. It helps me give you the most accurate, step-by-step information for your neighborhood.";
        }
      }

      // Avoid Bias / Political questions
      else if (msgLower.includes("who should i vote for") || msgLower.includes("best party") || msgLower.includes("bjp") || msgLower.includes("congress") || msgLower.includes("aap") || msgLower.includes("party")) {
        response = `As an impartial Election Assistant, I don't take sides! 🕊️\n\nMy job is to give you all the tools and facts you need to make your own choice${locationContext}. I recommend researching the candidates running in your constituency and reading their official manifestos. Your vote is your secret power!`;
      }

      // Generic Greetings
      else if (msgLower.startsWith("hi") || msgLower.startsWith("hello") || msgLower.startsWith("namaste")) {
        response = `Namaste! 👋 I am your friendly Election Assistant.\n\n${currentLocation ? `Since you are in **${currentLocation}**, I'm ready to help you with local details. ` : ''}How can I help you prepare today? Try asking me for an "Election Timeline" or say "ELI5 how to vote"!`;
      }

      // Fallback
      else {
        response = `That's a great question! To ensure you get the most accurate answer${locationContext}, I highly recommend checking the official Election Commission of India website (eci.gov.in).\n\nIf you'd like, I can help you with step-by-step guides! Try asking me "How to register" or "Explain voting like I'm 5".${locationPrompt}`;
      }

      resolve(response);
    }, 800); // 800ms delay to simulate typing/thinking
  });
};
