const providers = [
  {id:1,name:"Arun Kumar",service:"TV Repair",price:500,rating:4.9,reviews:128,distance:1.2,available:"Available today",image:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=700&q=80",description:"LED TV • Screen & setup"},
  {id:2,name:"Karthik S",service:"TV Repair",price:650,rating:4.8,reviews:96,distance:2.4,available:"Available tomorrow",image:"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&q=80",description:"Smart TV • Board repair"},
  {id:3,name:"Manoj Electricals",service:"Electrical",price:400,rating:4.9,reviews:84,distance:1.8,available:"Available today",image:"https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=700&q=80",description:"Wiring • Switches • Safety"},
  {id:4,name:"CoolCare Services",service:"AC Repair",price:700,rating:4.7,reviews:112,distance:3.1,available:"Available today",image:"https://images.unsplash.com/photo-1631545806609-4b4a4a6f8f9b?auto=format&fit=crop&w=700&q=80",description:"AC service • Cooling issue"},
  {id:5,name:"Ravi Plumbing",service:"Plumbing",price:300,rating:4.8,reviews:75,distance:1.5,available:"Available today",image:"https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=700&q=80",description:"Leak repair • Pipe fitting"},
  {id:6,name:"Bright Home Care",service:"Cleaning",price:850,rating:4.9,reviews:63,distance:2.7,available:"Available tomorrow",image:"https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80",description:"Deep cleaning • Home care"},
  {id:7,name:"FixIt Appliances",service:"Appliance Repair",price:550,rating:4.7,reviews:58,distance:2.2,available:"Available today",image:"https://images.unsplash.com/photo-1581092918056-0c4c3a3b8c5b?auto=format&fit=crop&w=700&q=80",description:"Washing machine • Fridge"}
];
let activeCategory = "TV Repair";
let selectedProvider = null;
let showAll = false;

const grid = document.getElementById("providerGrid");
const categoryGrid = document.getElementById("categoryGrid");
const modal = document.getElementById("modalBackdrop");
const toast = document.getElementById("toast");

function renderProviders(){
  let list = providers.filter(p => activeCategory === "All" || p.service === activeCategory);
  const sort = document.getElementById("sortSelect").value;
  if(sort === "rating") list.sort((a,b)=>b.rating-a.rating);
  if(sort === "price") list.sort((a,b)=>a.price-b.price);
  if(!showAll) list = list.slice(0,3);
  grid.innerHTML = list.length ? list.map(p=>`
    <article class="provider-card">
      <div class="provider-image"><img src="${p.image}" alt="${p.service} professional" onerror="this.src='https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80'">
        <span class="verified-pill">✓ Verified pro</span><span class="price-pill">₹${p.price} <small>/ visit</small></span>
      </div>
      <div class="provider-info">
        <div class="provider-top"><div><h3>${p.name}</h3><div class="service-name">${p.description}</div></div><div class="rating-small"><b>★</b> ${p.rating} <span>(${p.reviews})</span></div></div>
        <div class="provider-details"><span>⌖ ${p.distance} km away</span><span>◷ ${p.available.replace("Available ","")}</span></div>
        <div class="provider-bottom"><span class="availability">● ${p.available}</span><button class="book-btn" data-provider="${p.id}">Request service ↗</button></div>
      </div>
    </article>`).join("") : `<div class="empty-state">No professionals in this category yet. Try another service.</div>`;
  grid.querySelectorAll("[data-provider]").forEach(btn=>btn.addEventListener("click",()=>openRequest(Number(btn.dataset.provider))));
}
function setCategory(category){
  activeCategory=category;
  categoryGrid.querySelectorAll(".category-card").forEach(btn=>btn.classList.toggle("selected",btn.dataset.category===category));
  showAll=false;document.getElementById("moreBtn").textContent="View more professionals ↓";renderProviders();
}
categoryGrid.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>setCategory(btn.dataset.category)));

document.getElementById("searchBtn").addEventListener("click",()=>{
  const query=document.getElementById("searchInput").value.trim().toLowerCase();
  const found=providers.find(p=>p.service.toLowerCase().includes(query)||p.description.toLowerCase().includes(query));
  if(found){setCategory(found.service);document.getElementById("providers").scrollIntoView({behavior:"smooth"});}
  else{activeCategory="All";categoryGrid.querySelectorAll(".category-card").forEach(b=>b.classList.remove("selected"));showAll=true;renderProviders();document.getElementById("providers").scrollIntoView({behavior:"smooth"});}
});
document.getElementById("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("searchBtn").click()});
document.getElementById("sortSelect").addEventListener("change",renderProviders);
document.getElementById("moreBtn").addEventListener("click",()=>{showAll=!showAll;document.getElementById("moreBtn").textContent=showAll?"Show fewer ↑":"View more professionals ↓";renderProviders()});

function openRequest(id){
  selectedProvider=providers.find(p=>p.id===id);
  document.getElementById("modalTitle").textContent=`Request ${selectedProvider.service}`;
  document.getElementById("modalDesc").textContent=`Send a booking request to ${selectedProvider.name}.`;
  document.getElementById("modalPrice").textContent=`₹${selectedProvider.price}`;
  modal.classList.add("show");document.body.style.overflow="hidden";
}
function closeModal(){modal.classList.remove("show");document.body.style.overflow=""}
document.getElementById("modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
document.getElementById("requestForm").addEventListener("submit",e=>{
  e.preventDefault();closeModal();toast.textContent=`Request sent to ${selectedProvider.name}!`;toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),3000);e.target.reset();
});
document.getElementById("dateInput").min=new Date().toISOString().split("T")[0];
document.getElementById("providerBtn").addEventListener("click",()=>showToast("Provider registration is a frontend demo."));
document.getElementById("ctaProvider").addEventListener("click",()=>showToast("Provider registration is a frontend demo."));
document.getElementById("loginBtn").addEventListener("click",()=>showToast("Login screen can be added as another frontend page."));
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2800)}
document.getElementById("menuBtn").addEventListener("click",()=>document.querySelector(".nav-links").classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav-links").classList.remove("open")));
renderProviders();
