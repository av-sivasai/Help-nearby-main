// ================= ADMIN FUNCTIONS =================
function showAdmin() {
  const container = document.getElementById("rightColumn");
  container.innerHTML = `
    <h2>Admin - Manage Organizations</h2>
    <form id="orgForm">
      <input type="text" id="orgName" placeholder="Organization Name" required>
      <select id="orgCategory" required>
        <option value="">Select Category</option>
        <option value="food">Food</option>
        <option value="clothes">Clothes</option>
        <option value="shelter">Shelter</option>
      </select>
      <input type="text" id="orgLocation" placeholder="Location" required>
      <input type="text" id="orgContact" placeholder="Contact Info" required>
      <button type="submit">Add Organization</button>
    </form>
    <div class="admin-actions">
      <button onclick="deleteAllOrgs()" class="delete-all-btn">🗑️ Delete ALL Organizations</button>
      <p class="admin-note">Switch to User view to delete individual organizations</p>
    </div>
  `;

  document.getElementById("orgForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newOrg = {
      id: Date.now(), // Add unique ID for each organization
      name: document.getElementById("orgName").value,
      category: document.getElementById("orgCategory").value,
      location: document.getElementById("orgLocation").value,
      contact: document.getElementById("orgContact").value,
    };

    let orgs = JSON.parse(localStorage.getItem("orgs")) || [];
    orgs.push(newOrg);
    localStorage.setItem("orgs", JSON.stringify(orgs));

    alert("Organization added!");
    e.target.reset();
  });
}

// ================= USER FUNCTIONS =================
function showUser() {
  const container = document.getElementById("rightColumn");
  container.innerHTML = `
    <h2>User - Search Organizations</h2>
    <div class="search-container">
      <input type="text" id="searchLocation" placeholder="Search by location...">
      <select id="searchCategory">
        <option value="all">All Categories</option>
        <option value="food">Food</option>
        <option value="clothes">Clothes</option>
        <option value="shelter">Shelter</option>
      </select>
      <button onclick="filterOrgs()">Search</button>
    </div>
    <div id="orgList"></div>
  `;

  displayOrgs(JSON.parse(localStorage.getItem("orgs")) || []);
}

function displayOrgs(orgs) {
  const list = document.getElementById("orgList");
  list.innerHTML = "";

  if (orgs.length === 0) {
    list.innerHTML = "<p class='no-orgs'>No organizations found.</p>";
    return;
  }

  orgs.forEach((org) => {
    const card = document.createElement("div");
    card.className = "result-card";
    card.innerHTML = `
      <h3>${org.name}</h3>
      <p><strong>Category:</strong> ${org.category}</p>
      <p><strong>Location:</strong> ${org.location}</p>
      <p><strong>Contact:</strong> ${org.contact}</p>
      <div class="card-actions">
        <button onclick="openDonateForm('${org.name}')" class="donate-btn">💸 Donate</button>
        <button onclick="deleteOrg(${org.id})" class="delete-btn">❌ Delete</button>
      </div>
    `;
    list.appendChild(card);
  });
}

// ================= DELETE FUNCTIONS =================
function deleteOrg(id) {
  if (confirm("Are you sure you want to delete this organization?")) {
    let orgs = JSON.parse(localStorage.getItem("orgs")) || [];
    orgs = orgs.filter(org => org.id !== id);
    localStorage.setItem("orgs", JSON.stringify(orgs));
    displayOrgs(orgs);
    alert("Organization deleted!");
  }
}

function deleteAllOrgs() {
  if (confirm("⚠️ WARNING: This will delete ALL organizations. Continue?")) {
    localStorage.setItem("orgs", "[]");
    alert("All organizations deleted!");
    if (document.getElementById("orgList")) displayOrgs([]);
  }
}

// ================= EXISTING FUNCTIONS (Keep these unchanged) =================
function filterOrgs() {
  /* ... keep existing implementation ... */
}

function openDonateForm(orgName) {
  /* ... keep existing implementation ... */
}

function closeDonateForm() {
  /* ... keep existing implementation ... */
}

function submitDonation() {
  /* ... keep existing implementation ... */
}