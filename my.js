// this is for the booking popp up
<html>
  <body>
    
<div class="modal" id="bookingModal">
<div class="modal-content">
  <span class="close-btn" onclick="closeModal()">&times;</span>
  <h2>Book Now</h2>
  <form>
    <input type="text" placeholder="Your Name" required></input>
    <input type="email" placeholder="Your Email" required></input>
    <textarea placeholder="Message" rows="4" required></textarea>
    <button type="submit">Send</button>
  </form>
  </div>
</div>
  </body>
</html>



function openModal() {
  document.getElementById("bookingModal").style.display = "flex";
}
function closeModal() {
  document.getElementById("bookingModal").style.display = "none";
}
window.onclick = function(event) {
  let modal = document.getElementById("bookingModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
}
