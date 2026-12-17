function show(id){
document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
document.getElementById(id).classList.add('active');
}

function roomDetail(type){
let d={
single:`
<h3>Single Room Details</h3>
<div class="grid">
<img src="https://images.unsplash.com/photo-1618773928121-c32242e63f39">
<img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b">
</div>
<p>✔ Attached Bathroom ✔ Fan ✔ WiFi</p>`,

double:`
<h3>Double Room Details</h3>
<div class="grid">
<img src="https://images.unsplash.com/photo-1590490360182-c33d57733427">
<img src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf">
</div>
<p>✔ Bathroom ✔ Sofa ✔ TV ✔ WiFi</p>`,

deluxe:`
<h3>Deluxe Room Details</h3>
<div class="grid">
<img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c">
<img src="https://images.unsplash.com/photo-1600573472592-401b489a3cdc">
</div>
<p>✔ AC ✔ Sofa ✔ TV ✔ Luxury Bathroom ✔ WiFi</p>`
};
document.getElementById("roomInfo").innerHTML=d[type];
}