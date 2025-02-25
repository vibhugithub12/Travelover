// PWA setup
{
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/service-worker.js")
    .then(() => console.log("Service Worker Registered"))
    .catch((error) => console.log("Service Worker Registration Failed", error));
}

let deferredPrompt;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault(); // Stop default behavior
  deferredPrompt = event;

  // Show the install button
  document.getElementById("install-btn").style.display = "block";
});

// document.getElementById("install-btn").addEventListener("click", () => {
//   if (deferredPrompt) {
//     deferredPrompt.prompt();
//     deferredPrompt.userChoice.then((choiceResult) => {
//       if (choiceResult.outcome === "accepted") {
//         console.log("User installed the PWA");
//       } else {
//         console.log("User dismissed the PWA install prompt");
//       }
//       deferredPrompt = null;
//     });
//   }
// });
}
//  Above for PWA to make website downloadable.

// For implementing dark mode
tailwind.config = {
  darkMode: "class",
};
function toggleDarkMode() {
  document.documentElement.classList.toggle("dark");
  document.getElementById("bulb").style.color == "yellow"
    ? (document.getElementById("bulb").style.color = "grey")
    : (document.getElementById("bulb").style.color = "yellow");
}

// resisizing buttons
document.querySelectorAll("button").forEach((button) => {
  button.classList.add("hover:scale-110");
});

function handleClick() {
  let navUl = document.getElementById("nav_ul_Element");
  if (navUl.classList.contains("hidden")) {
    navUl.classList.remove("hidden");
  } else {
    navUl.classList.add("hidden");
  }
}

// Chatbot implementation
{
const chatBtn = document.getElementById("chat-btn");
const chatModal = document.getElementById("chat-modal");
const closeChat = document.getElementById("close-chat");
const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

// Show chat modal
chatBtn.addEventListener("click", () => {
    chatModal.classList.remove("hidden");
    chatModal.classList.add("flex");

});

// Close chat modal
closeChat.addEventListener("click", () => {
    chatModal.classList.add("hidden");
});

const travelKeywords = [
  // Basic Greetings & Conversation Starters
  "hi", "hello", "hey", "greetings", "good morning", "good afternoon", "good evening", 
  "how are you", "nice to meet you", "welcome", "how can I help you?", "what can I do for you?",

  // General Travel Terms
  "travel", "trip", "vacation", "holiday", "journey", "adventure", "tour", "tourism", "explore", 
  "sightseeing", "excursion", "backpacking", "getaway", "solo travel", "family vacation", 
  "romantic getaway", "honeymoon", "staycation", "weekend trip", "road trip", "travel guide", 
  "travel tips",

  // Destinations & Locations
  "destination", "city", "country", "continent", "island", "mountain", "beach", "national park", 
  "landmark", "famous places", "bucket list destinations", "travel spots", "Europe", "Asia", 
  "America", "Africa", "Australia", "London", "Paris", "New York", "Dubai", "Tokyo", "Madrid", 
  "Barcelona", "Bali", "Maldives", "Thailand", "Sydney", "Los Angeles", "Rome", "Venice", 
  "Hawaii", "Santorini", "Greece", "Iceland", "Amsterdam", "Berlin", "Singapore", "Hong Kong", 
  "India", "Mexico", "Canada",

  // Accommodation & Lodging
  "hotel", "hostel", "resort", "guesthouse", "homestay", "apartment rental", "Airbnb", "villa", 
  "bungalow", "beachfront stay", "mountain lodge", "budget hotel", "luxury hotel", "boutique hotel", 
  "all-inclusive resort", "cabin", "camping", "glamping", "best places to stay",

  // Flights & Transportation
  "flight", "airline", "airport", "boarding pass", "ticket", "visa", "passport", "customs", "baggage", 
  "luggage", "travel insurance", "security check", "layover", "connecting flight", "direct flight", 
  "round-trip", "one-way ticket", "economy class", "business class", "first class", "budget airlines", 
  "train", "bus", "car rental", "taxi", "uber", "lyft", "metro", "tram", "public transport", "ferry", 
  "cruise", "bike rental", "road trip", "best way to travel",

  // Trip Planning & Travel Essentials
  "itinerary", "travel checklist", "packing list", "travel budget", "travel deals", "cheap flights", 
  "last-minute travel", "travel packages", "travel agency", "best time to visit", "things to do", 
  "travel restrictions", "entry requirements", "currency exchange", "travel money", "safety tips", 
  "weather", "local customs", "language barrier", "culture", "best travel apps",

  // Activities & Attractions
  "beach activities", "hiking", "trekking", "skiing", "snowboarding", "camping", "scuba diving", 
  "snorkeling", "safari", "wildlife tours", "museums", "historical sites", "theme parks", "shopping", 
  "nightlife", "bars", "restaurants", "street food", "food tour", "festivals", "cultural events", 
  "sightseeing", "city tour", "hot air balloon", "helicopter tour", "cruise trip", "spa retreat", 
  "wellness travel", "yoga retreat", "photography spots", "adventure travel", "extreme sports", 
  "surfing", "kayaking", "fishing", "boating",

  // Food & Dining
  "local cuisine", "restaurants", "street food", "fine dining", "buffet", "Michelin star restaurants", 
  "vegan food", "vegetarian options", "halal food", "gluten-free dining", "food delivery", "cafés", 
  "coffee shops", "bars", "nightclubs", "traditional dishes", "cooking classes", "wine tasting", 
  "food markets",

  // Travel Issues & Customer Support
  "travel delays", "canceled flights", "lost baggage", "travel insurance claims", "visa problems", 
  "hotel booking issues", "flight refund", "emergency contact", "embassy", "medical emergency", 
  "local hospitals", "travel scam", "tourist safety", "lost passport", "customer service", "help desk", 
  "support", "refund policy", "cancellation policy"
];


function isTravelRelated(message) {
  return travelKeywords.some(keyword => message.toLowerCase().includes(keyword));
}

// function appendMessage(sender, message) {
//   const messageDiv = document.createElement("div");
//   messageDiv.classList.add("p-2", "rounded-lg","w-fit","max-w-[66.67%]", "text-white", "text-sm");

//   if (sender === "user") {
//       messageDiv.classList.add("bg-blue-500", "self-end", "ml-auto");
//   } else {
//       messageDiv.classList.add("bg-gray-700");
//   }

//   let formattedMessage = message
//       .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") 
//       .replace(/\n\n/g, "</p><p>") 
//       .replace(/\* (.*?)\n/g, "<li>$1</li>") 
//       .replace(/(<li>.*?<\/li>)+/gs, "<ul>$&</ul>"); 

//   messageDiv.innerHTML = `<p>${formattedMessage}</p>`; 
//   chatBox.appendChild(messageDiv);
//   chatBox.scrollTop = chatBox.scrollHeight;
// }
// Function to append message with a typing indicator
function appendMessage(sender, message, isTyping = false) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("p-2", "rounded-lg", "w-fit", "max-w-[66.67%]", "text-white", "text-sm");

  if (sender === "user") {
    messageDiv.classList.add("bg-blue-500", "self-end", "ml-auto");
  } else {
    messageDiv.classList.add("bg-gray-700");
  }

  if (isTyping) {
    messageDiv.innerHTML = `<p><em>Typing...</em></p>`;
    messageDiv.classList.add("italic", "opacity-75");
  } else {
    let formattedMessage = message
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n\n/g, "</p><p>")
      .replace(/\* (.*?)\n/g, "<li>$1</li>")
      .replace(/(<li>.*?<\/li>)+/gs, "<ul>$&</ul>");

    messageDiv.innerHTML = `<p>${formattedMessage}</p>`;
  }

  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;

  return messageDiv; // Return message element for updates
}

// Handle message send
sendBtn.addEventListener("click", async () => {
  const message = userInput.value.trim();
  if (!message) return;

  appendMessage("user", message);
  userInput.value = "";

  // Show typing indicator
  const typingIndicator = appendMessage("bot", "", true);

  // Fetch AI response
  const aiResponse = await fetchGeminiResponse(message);

  // Remove typing indicator
  chatBox.removeChild(typingIndicator);

  // Append actual response
  appendMessage("bot", aiResponse);
});



// Function to fetch AI response from Gemini API
async function fetchGeminiResponse(userMessage) {
  if (!isTravelRelated(userMessage)) {
    return "Sorry, I can only help with travel-related information.";
}
  try {
      const response = await fetch("/api/gemini", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: userMessage })
      });

      const data = await response.json();
      return data.reply || "I couldn't understand that.";
  } catch (error) {
      console.error("Error fetching response:", error);
      return "Error connecting to AI.";
  }
}

}


// Handle message send
// sendBtn.addEventListener("click", async () => {
//   const message = userInput.value.trim();
//   if (!message) return;

//   appendMessage("user", message);
//   userInput.value = "";

//   // Fetch AI response
//   const aiResponse = await fetchGeminiResponse(message);
//   appendMessage("bot", aiResponse);
// });
// }

// fetching the json file only once.
let dynamicData = null;

const fetchData = async () => {
  try {
    const response = await fetch("./data.json");
    const data = await response.json();
    dynamicData = data;
  } catch (error) {
    console.log("Error fetching data. ->", error);
  }
};
// ----------- fetching data complete in the above function --------------

// Header

// Main navigation links

let getNavItems = async () => {
  try {
    await fetchData();
    const navHeadingData = dynamicData.navHeadingData;
    const navDropDownData = dynamicData.navDropDownData;

    return [navHeadingData, navDropDownData];
  } catch (error) {
    console.log("Your error is " + error);
  }
};

let setNavItems = async () => {
  let navElement = document.getElementById("nav_ul_Element");
  let navData = await getNavItems();
  const [navHeadingData, navDropDownData] = navData;

  let dropDownMarkup = "";

  for (let j = 0; j < navDropDownData.length; j++) {
    dropDownMarkup += `<li class="md:p-2 p-2 text-center hover:bg-gray-200 cursor-pointer">
        <a href="#supportSection">${navDropDownData[j]}</a>
        </li>`;
  }

  for (let i = 0; i < navHeadingData.length; i++) {
    let markup = `
        <li
            class="group dark:hover:text-black relative text-xs rounded p-2 cursor-pointer hover:bg-gray-100"
          >
            <a  href="#">${navHeadingData[i]}</a
            ><i class="fa-solid fa-caret-down px-1" style="color: gray"></i>
            <ul
              class="absolute top-[4px] right-[100px]  md:left-0 md:top-full hidden group-hover:grid group-hover:grid-cols-1 bg-white border rounded text-center shadow-lg mb-0 w-[100px] py-2"
            >
            ${dropDownMarkup}
            </ul>
            </li>
            `;
    navElement.insertAdjacentHTML("beforeend", markup);
  }
};
setNavItems();

// SignIn click
{
const modal = document.getElementById("modal");
  const signInBtn = document.getElementById("SignIn");
  const closeModal = document.getElementById("closeModal");
  const googleSignIn = document.getElementById("googleSignIn");

  // Show Modal
  signInBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  });

  // Close Modal
  const closeModalHandler = () => {
    modal.classList.add("hidden");
  };

  closeModal.addEventListener("click", closeModalHandler);
  googleSignIn.addEventListener("click", closeModalHandler);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModalHandler();
  });
}
// Main navigation complete.

// Lang drop down

const getLangItems = async () => {
  await fetchData();
  let langDropDownData = dynamicData.langDropDownData;
  return langDropDownData;
};

const setLangItems = async () => {
  const langElement = document.getElementById("langDropDownElement");
  let langDropDownData = await getLangItems();

  let markup = "";
  for (let i = 0; i < langDropDownData.length; i++) {
    markup += `
            <li class="p-2 hover:bg-gray-200 cursor-pointer">
                <a href="#">${langDropDownData[i]}</a>
              </li>`;
  }
  langElement.insertAdjacentHTML("beforeend", markup);
};

setLangItems();
// Lang dropdown complete

// ---------------------- Header Complete --------------------------------

// First Hero section

const getBookingData = async () => {
  await fetchData();
  const bookingOptions = dynamicData.bookingOptions;
  return bookingOptions;
};

const setBookingData = async () => {
  let categoryList = document.getElementById("category-list");
  let bookingDetails = document.getElementById("booking-details");
  let bookingOptions = await getBookingData();

  let activeCategory = bookingOptions[0].category;

  const locationOptions = {
      Hotels: ["California", "Dubai", "Bali", "Madrid", "Munich", "Milan"],
      Destinations: ["Venice", "Paris","Tokyo","New York", "London","Rome", "Berlin", "Sydney"]
  };

  const renderCategories = () => {
      categoryList.innerHTML = "";
      bookingOptions.forEach((option) => {
          const li = document.createElement("li");
          li.textContent = option.category;
          li.className = `py-2 px-4 rounded-2xl cursor-pointer ${
              option.category === activeCategory ? "bg-black text-white" : ""
          }`;
          li.addEventListener("click", () => {
              activeCategory = option.category;
              renderCategories();
              renderDetails();
          });
          categoryList.appendChild(li);
      });
  };

  const renderDetails = () => {
      bookingDetails.innerHTML = `
          <div class="flex flex-col py-2 p-1 border-r-2 border-gray-400">
              <p>Location</p>
              <label class="text-white dark:text-gray-700" for="location-dropdown">.</label>
              <select id="location-dropdown" class="font-bold p-1 border rounded-md dark:bg-gray-700">
                  ${locationOptions[activeCategory].map(loc => `<option value="${loc}">${loc}</option>`).join("")}
              </select>
          </div>
          <div class="flex flex-col py-2 p-1">
              <p>Check In</p>
              <label class="text-white dark:text-gray-700" for="checkin-date">.</label>
              <input type="date" id="checkin-date" class="font-bold p-1 border rounded-md dark:bg-gray-700">
          </div>
          <div class="flex flex-col py-2 p-1 border-r-2 border-gray-400">
              <p>Check Out</p>
              <label class="text-white dark:text-gray-700" for="checkout-date">.</label>
              <input type="date" id="checkout-date" class="font-bold p-1 border rounded-md dark:bg-gray-700">
          </div>
          <div class="flex flex-col py-2 p-1">
              <p>Guests</p>
              <label class="text-white dark:text-gray-700" for="guests-dropdown">.</label>
              <select id="guests-dropdown" class="font-bold p-1 border rounded-md dark:bg-gray-700">
                  <option value="1">1</option>
                  <option value="2-4">2-4</option>
                  <option value="5+">5+</option>
              </select>
          </div>
      `;
  };

  renderCategories();
  renderDetails();
};

setBookingData();

// --- First section complete ---------------

// Search Result section 
const searches=async () => {
  let activeCategory = document.querySelector("#category-list .bg-black").textContent.trim();

  let selectedLocation = document.getElementById("location-dropdown").value;
  let searchResultsContainer = document.getElementById("search-results");
  
  let hotelData = [
    { name: "Dubai", img: "/assets/section3/first.png" },
    { name: "Dubai", img: "/assets/section3/i2.png" },
    { name: "Dubai", img: "/assets/section3/i3.png" },
    { name: "California", img: "/assets/section3/i2.png" },
    { name: "Milan", img: "/assets/section3/i3.png" },
    { name: "Munich", img: "/assets/section3/first.png" },
    { name: "Madrid", img: "/assets/section3/i2.png" },
    { name: "Bali", img: "/assets/section3/i3.png" }
  ];

  let destinationData = [
    { name: "Paris", img: "assets/section8/i5.png" },
    { name: "Venice", img: "assets/section8/venice.png" },
    { name: "Tokyo", img: "assets/section8/i1.png" },
    { name: "New York", img: "assets/section8/i2.png" },
    { name: "Venice", img: "assets/section8/i4.png" },
    { name: "London", img: "assets/section8/i4.png" },
    { name: "Rome", img: "assets/section8/i5.png" },
    { name: "Paris", img: "assets/section8/i6.png" }
  ];

let filteredData = activeCategory === "Hotels"
? hotelData.filter(item => item.name === selectedLocation)
: destinationData.filter(item => item.name === selectedLocation);

searchResultsContainer.innerHTML = `
<h2 class="text-2xl font-bold text-center mb-4">Search Results</h2>
<div class="flex flex-wrap justify-center gap-6">
  ${filteredData.length > 0 
    ? filteredData.map(item => `
      <div class="flex flex-col hover:scale-105 items-center text-left w-[250px] dark:text-black">
        <img class="object-cover w-[250px] h-[180px] rounded-t-2xl" src="${item.img}" alt="" />
        <div class="flex flex-col rounded-2xl border border-gray-300 bg-white p-4 w-full">
          <h3 class="text-lg font-bold text-center">${item.name}</h3>
          <h3 class="text-gray-500 text-sm text-center">
            2 days 3 nights • 4-6 guests
          </h3>
          <h3 class="flex justify-between items-center mt-4">
            <p class="font-bold text-lg">$48.25 <span class="text-sm text-gray-500">/person</span></p>
            <button aria-label="Book Hotel" class="bg-gray-200 px-3 py-2 text-xs rounded-2xl font-semibold">
              Book Now
            </button>
          </h3>
        </div>
      </div>
    `).join("")
    : "<p class='text-gray-500 text-center w-full'>No results found.</p>"
  }
</div>

<button id="clear-results" class="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg block mx-auto">
  Clear Results
</button>
`;

document.getElementById("clear-results").addEventListener("click", () => {
searchResultsContainer.innerHTML = "";
});


  searchResultsContainer.scrollIntoView({ behavior: "smooth" });
};


// Second section

const getDestinationData = async () => {
  await fetchData();
  const popularDestinationsData = dynamicData.popularDestinationsData;
  return popularDestinationsData;
};

const setDestinationData = async () => {
  let destinationElement = document.getElementById("destinationElement");
  let popularDestinationsData = await getDestinationData();
  let markup = "";
  for (let i = 0; i < popularDestinationsData.length; i++) {
    markup += `
    <figure class="flex-shrink-0 w-24 hover:scale-110">
            <img
              class="rounded-full"
              src="${popularDestinationsData[i].imgLink}"
              alt=""
            />
            <figcaption>${popularDestinationsData[i].name}</figcaption>
            <figcaption>${popularDestinationsData[i].tours} Tours</figcaption>
          </figure>
    `;
  }
  destinationElement.insertAdjacentHTML("beforeend", markup);
};
setDestinationData();
// --- Second section complete ---------------

// Third section

const getRecommendationData = async () => {
  await fetchData();
  const recommendationSectionData = dynamicData.recommendationSectionData;
  return recommendationSectionData;
};

let recommendationSectionData;
let recommendationElement = document.getElementById("recommendationElement");
const setRecommendationData = async () => {
  recommendationElement.innerHTML = "";

  recommendationSectionData = await getRecommendationData();

  let markup = "";
  for (let i = 0; i < 6; i++) {
    markup += `<div class="flex flex-col hover:scale-105 items-center text-left">
            <img
              class="object-cover w-full h-full rounded-t-3xl"
              src="${recommendationSectionData[i].hotelImage}"
              alt=""
            />
            <div
              class="flex flex-col rounded-3xl border border-gray-300 relative w-full h-fit bottom-4 bg-white p-8"
            >
              <h3 class="text-lg font-bold">
              ${recommendationSectionData[i].stayInfo}
              </h3>
              <h3 class="text-gray-500 flex justify-between">
                <p>${recommendationSectionData[i].days} days ${recommendationSectionData[i].nights} nights</p>
                <p>${recommendationSectionData[i].guestsFrom}-${recommendationSectionData[i].guestsUpto} guest</p>
              </h3>
              <h3 class="flex justify-between mt-8">
                <p class="font-bold text-lg">
                  ${recommendationSectionData[i].pricePerPerson} <span class="text-sm text-gray-500">/person</span>
                </p>
                <button
                  aria-label="Book Hotel"
                  class="bg-gray-200 px-2 hover:scale-110 py-3 text-xs rounded-3xl font-semibold"
                  
                >
                  Book Now
                </button>
              </h3>
            </div>
          </div>`;
  }
  recommendationElement.insertAdjacentHTML("beforeend", markup);
};
setRecommendationData();

let isLoaded = false;
function loadTours() {
  let markupFull = "";
  for (let i = 6; i < recommendationSectionData.length; i++) {
    markupFull += `<div class="flex flex-col hotelFull hover:scale-105 items-center text-left">
          <img
            class="object-cover w-full h-full rounded-t-3xl"
            src="${recommendationSectionData[i].hotelImage}"
            alt=""
          />
          <div
            class="flex flex-col rounded-3xl border border-gray-300 relative bottom-4 bg-white p-8"
          >
            <h3 class="text-lg font-bold">
            ${recommendationSectionData[i].stayInfo}
            </h3>
            <h3 class="text-gray-500 flex justify-between">
              <p>${recommendationSectionData[i].days} days ${recommendationSectionData[i].nights} nights</p>
              <p>${recommendationSectionData[i].guestsFrom}-${recommendationSectionData[i].guestsUpto} guest</p>
            </h3>
            <h3 class="flex justify-between mt-8">
              <p class="font-bold text-lg">
                ${recommendationSectionData[i].pricePerPerson} <span class="text-sm text-gray-500">/person</span>
              </p>
              <button
                aria-label="Book Hotel"
                class="bg-gray-200 px-2 py-3 text-xs rounded-3xl font-semibold"
                
              >
                Book Now
              </button>
            </h3>
          </div>
        </div>`;
  }
  if (!isLoaded) {
    recommendationElement.insertAdjacentHTML("beforeend", markupFull);
    isLoaded = !isLoaded;
    document.getElementById("recommendationBtn").textContent = "Show less";
  } else {
    const hotelListElements = document.querySelectorAll(".hotelFull");
    hotelListElements.forEach(function (element) {
      element.classList.add("hidden");
    });
    document.getElementById("recommendationBtn").textContent =
      "Load more tours";
    isLoaded = !isLoaded;
  }
}
// --- Third section complete ---------------

// Fourth section

const getClientData = async () => {
  await fetchData();

  const clientData = dynamicData.clientData;
  return clientData;
};

const setClientData = async () => {
  const clientData = await getClientData();

  document
    .getElementById("clientNum")
    .insertAdjacentText("afterbegin", clientData.clientNum);
  document
    .getElementById("destinationNum")
    .insertAdjacentText("afterbegin", clientData.destinationNum);
  document
    .getElementById("branchNum")
    .insertAdjacentText("afterbegin", clientData.branchNum);
  document
    .getElementById("campaignNum")
    .insertAdjacentText("afterbegin", clientData.campaignNum);
};

setClientData();
// --- Fourth section complete ---------------

// Fifth section
const getFlightData = async () => {
  await fetchData();

  const flightData = dynamicData.flightData;
  return flightData;
};

const setFlightData = async () => {
  const flightData = await getFlightData();

  let flightElement = document.getElementById("flightElement");
  let markup = "";
  for (let i = 0; i < flightData.length; i++) {
    markup += `
  <div class="flex items-center hover:scale-105 text-left w-full h-64">
            <img
              class="object-cover w-2/5 rounded-l-3xl h-full"
              src=${flightData[i].flightImage}
              alt=""
            />
            <div
              class="flex flex-col justify-evenly h-full w-full relative left-[-24px] border border-gray-300 bg-white p-4 rounded-3xl"
            >
              <div class="flex flex-col">
                <div class="flex justify-between text-xs text-gray-500">
                  <p>${flightData[i].fromDate}</p>
                  <p>${flightData[i].toDate}</p>
                </div>
                <div class="flex justify-between font-bold text-lg">
                  <p>${flightData[i].fromPlace}</p>
                  <p>&gt;</p>
                  <p>${flightData[i].toPlace}</p>
                </div>
              </div>
              <div class="flex flex-col">
                <div class="flex justify-between text-xs text-gray-500">
                  <p>Business</p>
                  <p class="text-gray-200">|</p>
                  <p>Business</p>
                </div>
                <div class="flex justify-between font-bold text-lg">
                  <p>${flightData[i].price}</p>
                  <p>${flightData[i].price}</p>
                </div>
              </div>
              <div
                class="flex justify-between text-xs text-gray-500 items-center"
              >
                <p>${flightData[i].seatsLeft} seats left</p>
                <button
                  aria-label="Book Flight"
                  class="font-semibold p-2 hover:scale-110 bg-gray-200 rounded-2xl text-black"
                >
                  Book now
                </button>
              </div>
            </div>
          </div>`;
  }
  flightElement.insertAdjacentHTML("beforeend", markup);
};

setFlightData();

// --- Fifth section complete ---------------

// Sixth section

// --- Sixth section complete ---------------

// Seventh section

const getFeatureData = async () => {
  await fetchData();

  const featureData = dynamicData.featureData;
  return featureData;
};

const setFeatureData = async () => {
  const featureData = await getFeatureData();

  let featureElement = document.getElementById("featureElement");
  let markup = "";
  for (let i = 0; i < featureData.length; i++) {
    markup += `
   <div class="flex hover:scale-105 p-2">
                <div class="">
                  <figure>
                    <img
                      class="w-20 p-2 bg-white rounded-md"
                      src="${featureData[i].featureImg}"
                      alt=""
                    />
                  </figure>
                </div>
                <div class="flex flex-col justify-evenly">
                  <h3 class="text-md font-bold px-2">${featureData[i].featureHeading}</h3>
                  <p class="text-gray-500 text-xs p-2">
                  ${featureData[i].featureInfo}
                  </p>
                  <p class="text-xs px-2">Learn more</p>
                </div>
              </div>`;
  }
  featureElement.insertAdjacentHTML("beforeend", markup);
};

setFeatureData();

const getDropdownData = async () => {
  await fetchData();
  return dynamicData.dropdownOptions;
};

const getPlacesData = async () => {
  await fetchData();
  return dynamicData.placesData;
};

const setDropdowns = async () => {
  const dropdownData = await getDropdownData();
  const ratingDropdown = document.getElementById("ratingDropdown");
  const priceDropdown = document.getElementById("priceDropdown");

  const clearFiltersButton = document.getElementById("clearFilters");
  clearFiltersButton.addEventListener("click", () => {
    document.getElementById("ratingDropdown").value = "";
    document.getElementById("priceDropdown").value = "";
    setPlacesData();
  });

  dropdownData.ratings.forEach((rating) => {
    let option = document.createElement("option");
    option.value = rating;
    option.textContent = rating;
    ratingDropdown.appendChild(option);
  });

  dropdownData.priceRange.forEach((price) => {
    let option = document.createElement("option");
    option.value = price;
    option.textContent = price;
    priceDropdown.appendChild(option);
  });

  ratingDropdown.addEventListener("change", setPlacesData);
  priceDropdown.addEventListener("change", setPlacesData);
};

const setPlacesData = async () => {
  const placesData = await getPlacesData();
  const ratingFilter = document.getElementById("ratingDropdown").value;
  const priceFilter = document.getElementById("priceDropdown").value;

  let filteredPlaces = placesData.filter((place) => {
    return (
      (ratingFilter === "" || place.rating === ratingFilter) &&
      (priceFilter === "" || place.priceRange === priceFilter)
    );
  });

  let placesElement = document.getElementById("placesElement");
  placesElement.innerHTML = "";

  let markup = "";
  filteredPlaces.forEach((place) => {
    markup += `
      <div class="border border-solid hover:scale-105 dark:bg-gray-500 text-left border-gray-200 rounded-2xl p-2">
        <figure>
          <img class="rounded-2xl" src="${place.placeImg}" alt="" />
        </figure>
        <h3 class="font-bold">${place.placeName}</h3>
        <div class="flex items-center justify-between ">
          <p class="text-gray-500 text-xs dark:text-white">${place.tours} tours, ${place.activities} activities</p>
          <button aria-label="View More" class="bg-gray-100 text-black self-center rounded-3xl p-1 px-2 text-xs">
            &gt;
          </button>
        </div>
      </div>
    `;
  });

  placesElement.insertAdjacentHTML("beforeend", markup);
};

setDropdowns();
setPlacesData();
// --- Eighth section complete ---------------

// Nineth section
function togglePlay(video) {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
}

const getVideosData = async () => {
  await fetchData();
  const videosData = dynamicData.videosData;
  return videosData;
};

const setVideosData = async () => {
  const videosData = await getVideosData();

  let videosElement = document.getElementById("videosElement");
  let markup = "";
  for (let i = 0; i < videosData.length; i++) {
    markup += `
   <video class=" ${
     i > 3 ? "col-span-12" : "col-span-6"
   } hover:scale-105 row-span-2 cursor-pointer" onmouseenter="togglePlay(this)" onmouseleave="togglePlay(this)" src="${
      videosData[i]
    }" muted></video>
  `;
  }
  videosElement.insertAdjacentHTML("beforeend", markup);
};

setVideosData();
// --- Nineth section complete ---------------

// Tenth section

// Tenth subsection
const getButtonData = async () => {
  await fetchData();
  const buttonData = dynamicData.buttonData;
  return buttonData;
};

const setButtonData = async () => {
  const buttonData = await getButtonData();
  let buttonElement = document.getElementById("buttonElement");
  let markup = "";

  for (let i = 0; i < buttonData.length; i++) {
    markup += `
     <button
              aria-label="More details"
              class="p-2 text-xs flex items-center font-semibold border border-solid border-gray-200 hover:scale-105"
            >
              <img class="px-2" src="/assets/section10/SVG.png" alt="" />${buttonData[i]}
            </button>`;
  }
  buttonElement.insertAdjacentHTML("beforeend", markup);
};

setButtonData();

// Tenth FAQ subsection
let fAqData;

const getFaQData = async () => {
  await fetchData();
  fAqData = dynamicData.fAqData;
  return fAqData;
};

const setFaQData = async () => {
  const fAqData = await getFaQData();
  let faQElement = document.getElementById("faQElement");
  let markup = "";
  for (let i = 0; i < fAqData.length; i++) {
    markup += `
    <div>

            <div class="flex w-full rounded-t-2xl bg-gray-100 pt-8 pb-4 items-center font-extrabold">
              <p class="w-2/12 text-xl md:text-3xl dark:text-black">0${
                i + 1
              }</p>
              <p class="w-8/12 text-left dark:text-black">
                ${fAqData[i].question}
              </p>
              <p class="w-2/12">
                <button id="faqBtn${i}" onclick="toggleAccordion(${i})" aria-label="Close"
                  class="bg-black rounded-sm text-white px-2 font-normal">
                  +
                </button>
              </p>
            </div>

            <div id="subSection${i}"
              class=" text-sm text-gray-600 bg-gray-100 pb-8 border hidden border-solid border-gray-200 justify-center">
              <p class="w-8/12">
                ${fAqData[i].answer}
              </p>
            </div>
          </div>
    `;
  }
  faQElement.insertAdjacentHTML("beforeend", markup);
};
setFaQData();

function toggleAccordion(index) {
  for (let i = 0; i < fAqData.length; i++) {
    if (i == index) {
      document.getElementById(`subSection${index}`).classList.toggle("hidden");
      document.getElementById(`subSection${index}`).classList.add("flex");
      let btnText = document.getElementById(`faqBtn${index}`);

      if (btnText.textContent.trim() === "+") {
        btnText.textContent = "x";
      } else {
        btnText.textContent = "+";
      }
    } else {
      let btnText = document.getElementById(`faqBtn${i}`);
      document.getElementById(`subSection${i}`).classList.add("hidden");
      btnText.textContent = "+";
    }
  }
}
// --- Tenth section complete ---------------

// Eleventh section
const getNewsData = async () => {
  await fetchData();
  const newsData = dynamicData.newsData;
  return newsData;
};

const setNewsData = async () => {
  const newsData = await getNewsData();
  let newsElement = document.getElementById("newsElement");
  let markup = "";

  for (let i = 0; i < newsData.length; i++) {
    markup += `
    <div class="flex flex-col hover:scale-105 items-center text-left">
          <img class="object-cover w-full h-full rounded-t-3xl" src="${newsData[i].imgLink}" alt="" />
          <div
            class="flex w-full flex-col rounded-3xl border border-gray-300 relative bottom-4 bg-white p-4 text-start">
            <div class="flex text-xs justify-evenly">
              <p>${newsData[i].dated}</p>
              <p> ${newsData[i].duration} mins</p>
              <p>${newsData[i].comments} comments</p>
            </div>
            <p class="text-sm font-semibold mt-2">
            ${newsData[i].subheading1}
            </p>
            <p class="text-sm font-semibold">
              ${newsData[i].subheading2}
            </p>
            <div class="flex justify-between mt-4">
              <figure class="flex text-xs items-center font-semibold">
                <img class="w-8 pr-2" src="${newsData[i].userImg}" alt="userImg" />
                <figcaption> ${newsData[i].username}</figcaption>
              </figure>
              <button aria-label="Click to book" class="bg-gray-200 hover:scale-105 p-2 px-4 text-xs rounded-3xl font-semibold">
                Book Now
              </button>
            </div>
          </div>
        </div>
    `;
  }
  newsElement.insertAdjacentHTML("beforeend", markup);
};

setNewsData();
// --- Eleventh section complete ---------------

// Footer
const getFooterData = async () => {
  await fetchData();
  const footerData = dynamicData.footerData;
  return footerData;
};

const setFooterData = async () => {
  const footerData = await getFooterData();
  // Company Data
  document
    .getElementById("companyLogo")
    .setAttribute("src", footerData.companyLogo);
  document.getElementById("companyName").textContent = footerData.companyName;
  document.getElementById("companyAddress").textContent = footerData.address;
  document.getElementById("workingHours").textContent = footerData.hours;
  document.getElementById("mailID").textContent = footerData.mail;
  document.getElementById("phoneNum").textContent = footerData.phone;
  document.getElementById("copyRight").textContent = footerData.copyRight;

  // Services
  const serviceList = footerData.serviceList;
  const serviceElement = document.getElementById("serviceElement");
  let markup = "";
  for (let i = 0; i < serviceList.length; i++) {
    markup += `
          <li class="hover:scale-105"><a href="#">${serviceList[i]}</a></li>
    `;
  }
  serviceElement.insertAdjacentHTML("beforeend", markup);

  // Additional Services
  const additionalServiceList = footerData.additionalServiceList;
  const additionalServiceElement = document.getElementById(
    "additionalServiceElement"
  );
  let additionalMarkup = "";
  for (let i = 0; i < additionalServiceList.length; i++) {
    additionalMarkup += `
          <li class="hover:scale-105 self-center"><a href="#">${additionalServiceList[i]}</a></li>
    `;
  }
  additionalServiceElement.insertAdjacentHTML("beforeend", additionalMarkup);

  // Socials
  const socials = footerData.socials;
  const socialsElement = document.getElementById("socialsElement");
  let socialMarkup = "";
  for (let i = 0; i < socials.length; i++) {
    socialMarkup += `
          <li class="hover:scale-105 px-2"><a href="#">
              <img class="w-4" src="${socials[i]}" alt="Logo">

            </a> </li>
    `;
  }
  socialsElement.insertAdjacentHTML("beforeend", socialMarkup);

  // Copyright Links
  const copyRightLinks = footerData.copyRightLinks;
  const copyRightElement = document.getElementById("copyRightLinksElement");
  let copyRightMarkup = "";
  for (let i = 0; i < copyRightLinks.length; i++) {
    copyRightMarkup += `
         <li class="hover:scale-105"><a href="#">${copyRightLinks[i]}</a></li>
    `;
  }
  copyRightElement.insertAdjacentHTML("beforeend", copyRightMarkup);
};
setFooterData();

document.getElementById('subscribe-btn').addEventListener('click', function () {
  const emailInput = document.getElementById('email-foot');
  const message = document.getElementById('message');
  const email = emailInput.value.trim();
  
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    message.textContent = "Email is not valid";
    message.className = "text-red-500 mt-2 text-sm";
  } else {
    message.textContent = "Subscribed!!";
    emailInput.value="";

    message.className = "text-green-500 mt-2 text-sm";
  }
});
// Footer Complete
