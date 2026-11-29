const isPagesFolder = window.location.pathname
  .toLowerCase()
  .includes("/pages/");

// PAGE LINKS
const homeLink = isPagesFolder ? "../index.html" : "index.html";

const exploreLink = isPagesFolder
  ? "explore-waste.html"
  : "Pages/explore-waste.html";

const resourcesLink = isPagesFolder
  ? "eco-resources.html"
  : "Pages/eco-resources.html";

const myEcotrackLink = isPagesFolder
  ? "my-eco-track.html"
  : "Pages/my-eco-track.html";

const loginLink = isPagesFolder ? "login.html" : "Pages/login.html";

// CURRENT PAGE
const currentPage = window.location.pathname.toLowerCase();

const isExploreWastePage = currentPage.includes("explore-waste.html");

const isMyEcoTrackPage = currentPage.includes("my-eco-track.html");

// SEARCH BAR
const myEcotrackSearchBar = isMyEcoTrackPage
  ? `
    <div class="flex items-center w-[190px] h-[42px]
                border border-[#AFC0AA] rounded-full
                px-3 bg-white">

        <span class="material-symbols-outlined
                     text-gray-500 text-[20px]">
            search
        </span>

        <input
            id="navEcoTrackSearch"
            type="text"
            placeholder="Search..."
            class="w-full bg-transparent outline-none
                   px-2 text-sm text-gray-700
                   placeholder:text-gray-500"
        >
    </div>
  `
  : "";

const exploreSearchBar = isExploreWastePage
  ? `
    <div class="flex items-center w-[190px] h-[42px]
                border border-[#AFC0AA] rounded-full
                px-3 bg-white">

        <span class="material-symbols-outlined
                     text-gray-500 text-[20px]">
            search
        </span>

        <input
            id="navWasteSearch"
            type="text"
            placeholder="Search..."
            class="w-full bg-transparent outline-none
                   px-2 text-sm text-gray-700
                   placeholder:text-gray-500"
        >
    </div>
  `
  : "";

// SEARCH ICON
const navSearchIcon = `
    <button
        type="button"
        class="text-[#647067] hover:text-[#166534]
               p-2 rounded-full hover:bg-[#F0FDF4]"
    >
        <span class="material-symbols-outlined text-[22px]">
            search
        </span>
    </button>
`;

// NAVBAR
const navbar = `

<header class="w-full bg-[#edf7e8] border-b border-[#66c829]">

    <nav class="max-w-7xl mx-auto px-6 lg:px-10 py-4
                flex items-center justify-between">

        <!-- LOGO -->
        <a
            href="${homeLink}"
            class="flex items-center gap-2 shrink-0"
        >
            <span class="material-symbols-outlined text-green-800">
                eco
            </span>

            <span class="text-xl font-bold text-[#17251C]">
                EcoTrack
            </span>
        </a>


        <!-- DESKTOP LINKS -->
        <div
            id="navLinks"
            class="hidden lg:flex items-center gap-2"
        >

            <a
                href="${homeLink}"
                class="nav-link px-4 py-2 rounded-lg
                       text-[#647067]
                       hover:text-[#166534]
                       hover:bg-[#F0FDF4]"
            >
                Home
            </a>

            <a
                href="${exploreLink}"
                class="nav-link px-4 py-2 rounded-lg
                       text-[#647067]
                       hover:text-[#166534]
                       hover:bg-[#F0FDF4]"
            >
                Explore Waste
            </a>

            <a
                href="${resourcesLink}"
                class="nav-link px-4 py-2 rounded-lg
                       text-[#647067]
                       hover:text-[#166534]
                       hover:bg-[#F0FDF4]"
            >
                Eco Resources
            </a>

            <a
                href="${myEcotrackLink}"
                class="nav-link px-4 py-2 rounded-lg
                       text-[#647067]
                       hover:text-[#166534]
                       hover:bg-[#F0FDF4]"
            >
                My EcoTrack
            </a>

        </div>


        <!-- DESKTOP ACTIONS -->
        <div
            id="navActions"
            class="hidden lg:flex items-center gap-2"
        >

            ${exploreSearchBar}
            ${myEcotrackSearchBar}

            ${!isMyEcoTrackPage ? navSearchIcon : ""}

            <a
                href="${exploreLink}"
                class="bg-[#16A34A]
                       text-white
                       px-5 py-3
                       rounded-full
                       font-semibold
                       text-sm
                       hover:bg-[#166534]
                       transition
                       whitespace-nowrap"
            >
                Get Started
            </a>

            <a
                href="${loginLink}"
                class="border border-[#16A34A]
                       text-[#16A34A]
                       px-5 py-2.5
                       rounded-full
                       font-semibold
                       text-sm
                       hover:bg-[#F0FDF4]
                       transition
                       whitespace-nowrap"
            >
                Login
            </a>

        </div>


        <!-- MOBILE MENU BUTTON -->
        <button
            id="menuButton"
            type="button"
            class="lg:hidden flex items-center justify-center
                   text-[#647067]
                   p-2
                   rounded-lg
                   hover:bg-[#F0FDF4]"
        >
            <span class="material-symbols-outlined text-[28px]">
                menu
            </span>
        </button>

    </nav>


    <!-- MOBILE MENU -->
    <div
        id="mobileMenu"
        class="hidden lg:hidden
               w-full
               bg-[#edf7e8]
               border-t border-[#66c829]
               px-6 py-4"
    >

        <div class="flex flex-col gap-2">

            <a
                href="${homeLink}"
                class="px-4 py-3 rounded-lg
                       text-[#647067]
                       hover:bg-[#F0FDF4]"
            >
                Home
            </a>

            <a
                href="${exploreLink}"
                class="px-4 py-3 rounded-lg
                       text-[#647067]
                       hover:bg-[#F0FDF4]"
            >
                Explore Waste
            </a>

            <a
                href="${resourcesLink}"
                class="px-4 py-3 rounded-lg
                       text-[#647067]
                       hover:bg-[#F0FDF4]"
            >
                Eco Resources
            </a>

            <a
                href="${myEcotrackLink}"
                class="px-4 py-3 rounded-lg
                       text-[#647067]
                       hover:bg-[#F0FDF4]"
            >
                My EcoTrack
            </a>

            <a
                href="${loginLink}"
                class="px-4 py-3 rounded-lg
                       text-[#647067]
                       hover:bg-[#F0FDF4]"
            >
                Login
            </a>


            <!-- MOBILE ACTIONS -->
            <div class="flex flex-col gap-3 px-4 py-3">

                ${
                  isMyEcoTrackPage
                    ? myEcotrackSearchBar
                    : isExploreWastePage
                      ? exploreSearchBar
                      : ""
                }

                <a
                    href="${exploreLink}"
                    class="text-center
                           bg-[#16A34A]
                           text-white
                           px-5 py-3
                           rounded-full
                           font-semibold
                           text-sm
                           hover:bg-[#166534]"
                >
                    Get Started
                </a>

            </div>

        </div>

    </div>

</header>

`;

// INSERT NAVBAR
document.getElementById("navbar").innerHTML = navbar;

// MOBILE MENU FUNCTION
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

if (menuButton && mobileMenu) {
  menuButton.addEventListener("click", function () {
    mobileMenu.classList.toggle("hidden");
  });
}

// ACTIVE NAVIGATION LINK
const currentPath = window.location.pathname.toLowerCase();

document.querySelectorAll(".nav-link").forEach(function (link) {
  const href = link.getAttribute("href").toLowerCase();

  if (
    (currentPath.endsWith("/") || currentPath.endsWith("index.html")) &&
    href.includes("index.html")
  ) {
    link.classList.add("bg-[#DCFCE7]", "text-[#166534]", "font-medium");
  }

  if (
    currentPath.includes("explore-waste.html") &&
    href.includes("explore-waste.html")
  ) {
    link.classList.add("bg-[#DCFCE7]", "text-[#166534]", "font-medium");
  }

  if (
    currentPath.includes("eco-resources.html") &&
    href.includes("eco-resources.html")
  ) {
    link.classList.add("bg-[#DCFCE7]", "text-[#166534]", "font-medium");
  }

  if (
    currentPath.includes("my-eco-track.html") &&
    href.includes("my-eco-track.html")
  ) {
    link.classList.add("bg-[#DCFCE7]", "text-[#166534]", "font-medium");
  }
});
