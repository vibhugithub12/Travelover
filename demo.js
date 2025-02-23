// Eighth section

// const getPlacesData = async () => {
//   await fetchData();

//   const placesData = dynamicData.placesData;
//   return placesData;
// };

// const setPlacesData = async () => {
//   const placesData = await getPlacesData();

//   let placesElement = document.getElementById("placesElement");
//   let markup = "";
//   for (let i = 0; i < placesData.length; i++) {
//     markup += `
//   <div
//             class="border border-solid hover:scale-105 text-left border-gray-200 rounded-2xl p-2"
//           >
//             <figure>
//               <img class="rounded-2xl" src="${placesData[i].placeImg}" alt="" />
//             </figure>
//             <h3 class="font-bold">${placesData[i].placeName}</h3>
//             <div class="flex items-center justify-between">
//               <p class="text-gray-500 text-xs">${placesData[i].tours} tours,${placesData[i].activities} activities</p>
//               <button
//                 aria-label="View More"
//                 class="bg-gray-100 text-black self-center rounded-3xl p-1 px-2 text-xs"
//               >
//                 &gt;
//               </button>
//             </div>
//           </div>
//    `;
//   }
//   placesElement.insertAdjacentHTML("beforeend", markup);
// };

// setPlacesData();
