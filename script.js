const form = document.getElementById("complaintForm");
const photo = document.getElementById("photo");
const preview = document.getElementById("preview");
const locationText = document.getElementById("locationText");
const result = document.getElementById("result");

let latitude = null;
let longitude = null;
let photoReady = false;

// Display selected photo
photo.addEventListener("change", function () {
  const file = photo.files[0];

  photoReady = false;
  preview.hidden = true;

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image.");
    photo.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Please select a photo smaller than 5 MB.");
    photo.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function () {
    preview.src = reader.result;
    preview.hidden = false;
    photoReady = true;
  };

  reader.readAsDataURL(file);
});

// Get current location
document.getElementById("locationBtn")
.addEventListener("click", function () {

  if (!navigator.geolocation) {
    locationText.textContent =
      "Location is not supported.";
    return;
  }

  locationText.textContent = "Getting location...";

  navigator.geolocation.getCurrentPosition(
    function (position) {
      latitude = position.coords.latitude;
      longitude = position.coords.longitude;

      locationText.textContent =
        "Latitude: " + latitude +
        " | Longitude: " + longitude;
    },
    function () {
      locationText.textContent =
        "Location permission denied or unavailable.";
    }
  );
});

// Submit complaint demo
form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (latitude === null || longitude === null) {
    alert("Please select your current location.");
    return;
  }

  if (!photoReady) {
    alert("Please upload a photo.");
    return;
  }

  const complaintId =
    "PK" + Date.now().toString().slice(-8);

  result.replaceChildren();

  const heading = document.createElement("h3");
  heading.textContent = "Complaint submitted successfully!";

  const details = document.createElement("p");
  details.textContent =
    "Complaint ID: " + complaintId +
    " | Status: Pending";

  const map = document.createElement("a");
  map.href = "https://www.google.com/maps?q=" +
    latitude + "," + longitude;
  map.target = "_blank";
  map.rel = "noopener noreferrer";
  map.textContent = "View location on Google Maps";

  result.append(heading, details, map);

  alert(
    "Demo submission complete. ID: " + complaintId +
    ". This complaint is not saved online yet."
  );
});