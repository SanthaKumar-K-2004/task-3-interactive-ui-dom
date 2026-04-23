const listElement = document.getElementById("userList");
const detailsPanel = document.getElementById("detailsPanel");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const sortNameBtn = document.getElementById("sortNameBtn");
const toggleViewBtn = document.getElementById("toggleViewBtn");
const resetBtn = document.getElementById("resetBtn");
const addRandomUserBtn = document.getElementById("addRandomUserBtn");

const totalCount = document.getElementById("totalCount");
const activeCount = document.getElementById("activeCount");
const visibleCount = document.getElementById("visibleCount");
const userTemplate = document.getElementById("userItemTemplate");

let users = [];
let selectedUserId = null;
let currentSearch = "";
let currentStatus = "All";
let isCardView = true;
let isSortAsc = true;

const randomNames = ["Neha Verma", "Arjun Das", "Sara Khan", "Manav Shah", "Priya Kulkarni"];
const randomRoles = ["Support Engineer", "Tech Writer", "Security Analyst", "Business Analyst", "UX Researcher"];
const randomCities = ["Jaipur", "Noida", "Kochi", "Indore", "Lucknow"];
const statuses = ["Active", "Inactive", "Pending"];

init();

async function init() {
  const response = await fetch("users.json");
  users = await response.json();
  render();
  attachEvents();
}

function attachEvents() {
  searchInput.addEventListener("input", (event) => {
    currentSearch = event.target.value.trim().toLowerCase();
    render();
  });

  statusFilter.addEventListener("change", (event) => {
    currentStatus = event.target.value;
    render();
  });

  sortNameBtn.addEventListener("click", () => {
    isSortAsc = !isSortAsc;
    sortNameBtn.textContent = `Sort by Name (${isSortAsc ? "A-Z" : "Z-A"})`;
    render();
  });

  toggleViewBtn.addEventListener("click", () => {
    isCardView = !isCardView;
    toggleViewBtn.textContent = isCardView ? "Switch to List View" : "Switch to Card View";
    render();
  });

  resetBtn.addEventListener("click", () => {
    currentSearch = "";
    currentStatus = "All";
    isSortAsc = true;
    selectedUserId = null;

    searchInput.value = "";
    statusFilter.value = "All";
    sortNameBtn.textContent = "Sort by Name (A-Z)";

    detailsPanel.innerHTML = "<p>Select a user card to view details.</p>";
    render();
  });

  addRandomUserBtn.addEventListener("click", () => {
    const user = createRandomUser();
    users = [...users, user];
    render();
  });
}

function getFilteredUsers() {
  const filtered = users.filter((user) => {
    const textMatch = [user.name, user.role, user.city]
      .join(" ")
      .toLowerCase()
      .includes(currentSearch);

    const statusMatch = currentStatus === "All" || user.status === currentStatus;
    return textMatch && statusMatch;
  });

  return filtered.sort((a, b) => {
    const result = a.name.localeCompare(b.name);
    return isSortAsc ? result : result * -1;
  });
}

function render() {
  const filteredUsers = getFilteredUsers();

  listElement.classList.toggle("cards", isCardView);
  listElement.innerHTML = "";

  filteredUsers.forEach((user) => {
    const node = userTemplate.content.cloneNode(true);
    const item = node.querySelector(".user-item");
    const name = node.querySelector(".name");
    const role = node.querySelector(".role");
    const statusPill = node.querySelector(".status-pill");
    const removeBtn = node.querySelector(".remove-btn");

    item.dataset.id = String(user.id);
    name.textContent = user.name;
    role.textContent = `${user.role} • ${user.city}`;

    statusPill.textContent = user.status;
    statusPill.className = `status-pill status-${user.status.toLowerCase()}`;

    if (user.id === selectedUserId) {
      item.classList.add("selected");
    }

    item.addEventListener("click", () => showDetails(user));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showDetails(user);
      }
    });

    removeBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      users = users.filter((entry) => entry.id !== user.id);

      if (selectedUserId === user.id) {
        selectedUserId = null;
        detailsPanel.innerHTML = "<p>Select a user card to view details.</p>";
      }

      render();
    });

    listElement.appendChild(node);
  });

  emptyState.classList.toggle("hidden", filteredUsers.length > 0);
  updateSummary(filteredUsers.length);
}

function updateSummary(visibleUsersCount) {
  const activeUsersCount = users.filter((user) => user.status === "Active").length;

  totalCount.textContent = String(users.length);
  activeCount.textContent = String(activeUsersCount);
  visibleCount.textContent = String(visibleUsersCount);
}

function showDetails(user) {
  selectedUserId = user.id;

  detailsPanel.innerHTML = `
    <p><strong>Name:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Role:</strong> ${user.role}</p>
    <p><strong>Status:</strong> ${user.status}</p>
    <p><strong>City:</strong> ${user.city}</p>
    <p><strong>User ID:</strong> ${user.id}</p>
  `;

  render();
}

function createRandomUser() {
  const id = Math.max(...users.map((user) => user.id), 0) + 1;
  const name = randomNames[Math.floor(Math.random() * randomNames.length)];
  const role = randomRoles[Math.floor(Math.random() * randomRoles.length)];
  const city = randomCities[Math.floor(Math.random() * randomCities.length)];
  const status = statuses[Math.floor(Math.random() * statuses.length)];

  return {
    id,
    name,
    role,
    city,
    status,
    email: `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`
  };
}
