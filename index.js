// fetching the json file only once.
let dynamicData = null;

const fetchData = async () => {
  try {
    const response = await fetch("./data.json");
    const data = await response.json();
    dynamicData=data;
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
      dropDownMarkup += `<li class="md:p-2 p-4 text-center hover:bg-gray-200 cursor-pointer">
        <a href="#">${navDropDownData[j]}</a>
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
              class="absolute top-[4px] right-[100px] md:left-0 md:top-full hidden group-hover:grid group-hover:grid-cols-2 bg-white border rounded text-center shadow-lg mb-0 w-[25vw] py-2"
            >
            ${dropDownMarkup}
            </ul>
            </li>
            `;
    navElement.insertAdjacentHTML("beforeend", markup);
  }
};
setNavItems();
// Main navigation complete.

// Lang drop down

const getLangItems= async()=>{
  await fetchData();
  let langDropDownData = dynamicData.langDropDownData;
  return langDropDownData;
}

const setLangItems = async () => {
  const langElement = document.getElementById("langDropDownElement");
  let langDropDownData=await getLangItems();

  let markup='';
  for (let i = 0; i < langDropDownData.length; i++) {
        markup+= `
            <li class="p-2 hover:bg-gray-200 cursor-pointer">
                <a href="#">${langDropDownData[i]}</a>
              </li>`;
  }
  langElement.insertAdjacentHTML("beforeend",markup);
};

setLangItems();
// Lang dropdown complete

// ---------------------- Header Complete --------------------------------

// First Hero section


// --- First section complete ---------------


// Second section

const getDestinationData=async()=>{
  await fetchData();
  const popularDestinationsData=dynamicData.popularDestinationsData;
  return popularDestinationsData;
}

const setDestinationData=async()=>{
  let destinationElement=document.getElementById("destinationElement");
  let popularDestinationsData=await getDestinationData();
  let markup='';
  for(let i=0;i<popularDestinationsData.length;i++){
    markup+=
    `
    <figure class="flex-shrink-0 w-24 hover:scale-110">
            <img
              class="rounded-full"
              src="${popularDestinationsData[i].imgLink}"
              alt=""
            />
            <figcaption>${popularDestinationsData[i].name}</figcaption>
            <figcaption>${popularDestinationsData[i].tours} Tours</figcaption>
          </figure>
    `
  }
  destinationElement.insertAdjacentHTML("beforeend",markup);
}
setDestinationData();
// --- Second section complete ---------------


// Third section

const getRecommendationData=async()=>{
  await fetchData();
  const recommendationSectionData=dynamicData.recommendationSectionData;
  return recommendationSectionData;
}

const setRecommendationData=async()=>{
  let recommendationElement=document.getElementById('recommendationElement');
  let recommendationSectionData=await getRecommendationData();
  let markup='';
  for(let i=0;i<recommendationSectionData.length;i++){
    markup+=
    `<div class="flex flex-col hover:scale-105 items-center text-left">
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
          </div>`
  }
  recommendationElement.insertAdjacentHTML("beforeend",markup);
}
setRecommendationData();
// --- Third section complete ---------------
