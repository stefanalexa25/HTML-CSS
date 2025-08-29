'use strict';

function loadGoogleMaps() {
  // Set your Google Maps key here
  let key = "AIzaSyCQmbLxDOb1kSO6PNel1BuMv5vJuOAtDO8";  
  // Set your callback function here
  let callback = "gmapController.initialize";

  // Create a new <script> element
  let elem = document.createElement("script");
  elem.type = "text/javascript";
  elem.src = "https://maps.googleapis.com/maps/api/js?key=" + key + "&callback=" + callback + "&libraries=geometry";
  document.body.appendChild(elem);
}