// fetching the json file only once.
let dynamicData=null;

const fetchData=async()=>{
  try{
  const response = await fetch("./data.json");
  const data = await response.json();
  dynamicData=data;
  }catch(error){
    console.log("Error fetching data. ->",error);
  }
}



// ----------- fetching complete till above --------------

// Header
// Navigation links
let navElement = document.getElementById("nav_ul");

let getNavItems = async() => {
  try {
    await fetchData();
    const navList = dynamicData.navHeading;
    const navDropDown = dynamicData.navDropDowns;

    return [navList,navDropDown];
  } catch (error) {
    console.log("Your error is " + error);
  }
};

let setNavItems = async() => {
  let navLists = await getNavItems();
  const [navArray,navDropDownArray]=navLists;

  let dropMarkup='';

  for (let j = 0; j < navDropDownArray.length; j++) {
      dropMarkup += `<li class="md:p-2 p-4 text-center hover:bg-gray-200 cursor-pointer">
        <a href="#">${navDropDownArray[j]}</a>
        </li>`;
  }

  for (let i = 0; i < navArray.length; i++) {
    let markup = `
        <li
            class="group dark:hover:text-black relative text-xs rounded p-2 cursor-pointer hover:bg-gray-100"
          >
            <a  href="#">${navArray[i]}</a
            ><i class="fa-solid fa-caret-down px-1" style="color: gray"></i>
            <ul
              class="absolute top-[4px] right-[100px] md:left-0 md:top-full hidden group-hover:grid group-hover:grid-cols-2 bg-white border rounded text-center shadow-lg mb-0 w-[25vw] py-2"
            >
            ${dropMarkup}
            </ul>
            </li>
            `;
    navElement.insertAdjacentHTML("beforeend", markup);
  }
};
setNavItems();
// Main navigation complete.

// Lang drop down
const langElement = document.getElementById("langDropDown");

const getLangItems=async()=>{
  let langDropDown=await dynamicData.langDropDown;
  return langDropDown;
}

