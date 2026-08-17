const restaurants = [
  {id:1,name:"Spice Route",cuisine:"Indian",rating:4.8,price:"₹₹",time:"25–35 min",img:"https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"},
  {id:2,name:"Bella Pizza",cuisine:"Italian",rating:4.7,price:"₹₹",time:"20–30 min",img:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"},
  {id:3,name:"Burger House",cuisine:"American",rating:4.6,price:"₹",time:"20–25 min",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"},
  {id:4,name:"Dragon Bowl",cuisine:"Chinese",rating:4.9,price:"₹₹₹",time:"30–40 min",img:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80"}
];

const foods = [
  {id:101,name:"Butter Chicken",restaurant:"Spice Route",category:"Indian",diet:"Non-Veg",price:299,desc:"Creamy tomato curry with tender chicken and aromatic spices.",ingredients:"Chicken, tomato, cream, butter, spices",nutrition:"520 kcal",img:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"},
  {id:102,name:"Paneer Tikka",restaurant:"Spice Route",category:"Indian",diet:"Veg",price:249,desc:"Char-grilled paneer with peppers, onion and Indian spices.",ingredients:"Paneer, peppers, onion, yogurt, spices",nutrition:"390 kcal",img:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80"},
  {id:103,name:"Margherita Pizza",restaurant:"Bella Pizza",category:"Pizza",diet:"Veg",price:349,desc:"Classic pizza with tomato, mozzarella and fresh basil.",ingredients:"Flour, tomato, mozzarella, basil, olive oil",nutrition:"610 kcal",img:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"},
  {id:104,name:"Classic Cheeseburger",restaurant:"Burger House",category:"Burger",diet:"Non-Veg",price:279,desc:"Juicy grilled patty with cheese, lettuce, tomato and house sauce.",ingredients:"Beef/chicken patty, cheese, bun, vegetables",nutrition:"680 kcal",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"},
  {id:105,name:"Veg Hakka Noodles",restaurant:"Dragon Bowl",category:"Chinese",diet:"Veg",price:229,desc:"Wok-tossed noodles with crunchy vegetables and savory sauce.",ingredients:"Noodles, cabbage, carrot, capsicum, soy sauce",nutrition:"430 kcal",img:"https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80"},
  {id:106,name:"Chocolate Lava Cake",restaurant:"Sweet Oven",category:"Dessert",diet:"Veg",price:179,desc:"Warm chocolate cake with a rich molten centre.",ingredients:"Chocolate, flour, butter, sugar, eggs",nutrition:"450 kcal",img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"},
  {id:107,name:"Mango Smoothie",restaurant:"Fresh Sips",category:"Drinks",diet:"Gluten-Free",price:149,desc:"Fresh mango blended into a creamy chilled smoothie.",ingredients:"Mango, milk, yogurt, honey",nutrition:"240 kcal",img:"https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=800&q=80"},
  {id:108,name:"Chicken Biryani",restaurant:"Spice Route",category:"Indian",diet:"Non-Veg",price:329,desc:"Fragrant basmati rice layered with spiced chicken and herbs.",ingredients:"Basmati rice, chicken, saffron, onion, spices",nutrition:"720 kcal",img:"https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=800&q=80"}
];

let cart = JSON.parse(localStorage.getItem("freshbiteCart") || "[]");
let orders = JSON.parse(localStorage.getItem("freshbiteOrders") || "[]");
let currentDiet = "all";

function save(){localStorage.setItem("freshbiteCart",JSON.stringify(cart));updateCartCount();}
function money(n){return "₹"+n.toLocaleString("en-IN");}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}

function renderRestaurants(){
  const cuisine=document.getElementById("cuisineFilter").value;
  const rating=Number(document.getElementById("ratingFilter").value);
  const price=document.getElementById("priceFilter").value;
  const list=restaurants.filter(r=>(cuisine==="all"||r.cuisine===cuisine)&&r.rating>=rating&&(price==="all"||r.price===price));
  document.getElementById("restaurantGrid").innerHTML=list.map(r=>`
    <article class="restaurant-card">
      <img src="${r.img}" alt="${r.name}">
      <div class="card-body"><h3>${r.name}</h3><div class="meta"><span class="rating">★ ${r.rating}</span><span>${r.cuisine}</span><span>${r.price}</span></div><div class="meta">🛵 ${r.time}</div></div>
    </article>`).join("") || `<p class="empty">No restaurants match your filters.</p>`;
}

function renderMenu(){
  const q=document.getElementById("searchInput").value.toLowerCase();
  const list=foods.filter(f=>(currentDiet==="all"||f.diet===currentDiet)&&(f.name.toLowerCase().includes(q)||f.restaurant.toLowerCase().includes(q)||f.category.toLowerCase().includes(q)));
  document.getElementById("menuGrid").innerHTML=list.map(f=>`
    <article class="food-card">
      <img src="${f.img}" alt="${f.name}" onclick="openProduct(${f.id})" style="cursor:pointer">
      <div class="card-body">
        <span class="diet ${f.diet==="Non-Veg"?"nonveg":""}">${f.diet}</span>
        <h3>${f.name}</h3><div class="meta">${f.restaurant} · ${f.category}</div>
        <div class="price">${money(f.price)}</div>
        <button class="add" onclick="addToCart(${f.id})">+</button>
      </div>
    </article>`).join("") || `<p class="empty">No dishes found.</p>`;
}

function setDiet(d,el){currentDiet=d;document.querySelectorAll(".tag").forEach(x=>x.classList.remove("active"));el.classList.add("active");renderMenu();}
function filterCategory(c){document.getElementById("searchInput").value="";currentDiet="all";document.querySelectorAll(".tag").forEach((x,i)=>x.classList.toggle("active",i===0));document.getElementById("menu").scrollIntoView();setTimeout(()=>{const old=foods.filter(f=>f.category===c);document.getElementById("menuGrid").innerHTML=old.map(foodCard).join("")},100);}
function foodCard(f){return `<article class="food-card"><img src="${f.img}" alt="${f.name}" onclick="openProduct(${f.id})" style="cursor:pointer"><div class="card-body"><span class="diet ${f.diet==="Non-Veg"?"nonveg":""}">${f.diet}</span><h3>${f.name}</h3><div class="meta">${f.restaurant}</div><div class="price">${money(f.price)}</div><button class="add" onclick="addToCart(${f.id})">+</button></div></article>`}

function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});save();toast("Added to your cart 🛒");}
function updateCartCount(){document.getElementById("cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);}
function cartTotal(){return cart.reduce((sum,x)=>{const f=foods.find(f=>f.id===x.id);return sum+f.price*x.qty},0);}
function openCart(){renderCart();document.getElementById("cartModal").classList.remove("hidden");}
function closeCart(){document.getElementById("cartModal").classList.add("hidden");}
function renderCart(){
  const el=document.getElementById("cartItems");
  if(!cart.length){el.innerHTML='<div class="empty">Your cart is empty.<br>🍽️ Add something delicious!</div>';document.getElementById("cartSummary").innerHTML="";document.getElementById("checkoutBtn").disabled=true;return;}
  document.getElementById("checkoutBtn").disabled=false;
  el.innerHTML=cart.map(x=>{const f=foods.find(f=>f.id===x.id);return `<div class="cart-row"><img src="${f.img}" alt="${f.name}"><div><strong>${f.name}</strong><div>${money(f.price)} × ${x.qty}</div></div><div class="qty"><button onclick="changeQty(${f.id},-1)">−</button><b>${x.qty}</b><button onclick="changeQty(${f.id},1)">+</button></div></div>`}).join("");
  const subtotal=cartTotal(),delivery=subtotal>=499?0:40;
  document.getElementById("cartSummary").innerHTML=`<div class="cart-total"><span>Subtotal</span><span>${money(subtotal)}</span></div><div class="meta"><span>Delivery: ${delivery?money(delivery):"FREE"}</span></div><div class="cart-total"><span>Total</span><span>${money(subtotal+delivery)}</span></div>`;
}
function changeQty(id,n){const x=cart.find(x=>x.id===id);x.qty+=n;if(x.qty<=0)cart=cart.filter(x=>x.id!==id);save();renderCart();}

function openProduct(id){const f=foods.find(x=>x.id===id);document.getElementById("productDetail").innerHTML=`<img src="${f.img}" alt="${f.name}"><span class="eyebrow">${f.restaurant} · ${f.diet}</span><h2>${f.name}</h2><p>${f.desc}</p><div class="nutrition"><span>🔥 ${f.nutrition}</span><span>🥗 ${f.diet}</span><span>👨‍🍳 Freshly made</span></div><p><strong>Ingredients:</strong> ${f.ingredients}</p><h3 style="margin:15px 0">${money(f.price)}</h3><button class="btn primary full" onclick="addToCart(${f.id});closeProduct()">Add to Cart</button>`;document.getElementById("productModal").classList.remove("hidden");}
function closeProduct(){document.getElementById("productModal").classList.add("hidden");}

function openCheckout(){if(!cart.length)return;closeCart();document.getElementById("checkoutTotal").innerHTML=`<div class="cart-total"><span>Order total</span><span>${money(cartTotal()+(cartTotal()>=499?0:40))}</span></div>`;document.getElementById("checkoutModal").classList.remove("hidden");}
function closeCheckout(){document.getElementById("checkoutModal").classList.add("hidden");}
function placeOrder(e){e.preventDefault();const order={id:"FB"+Date.now().toString().slice(-6),date:new Date().toLocaleString("en-IN"),address:document.getElementById("address").value,total:cartTotal()+(cartTotal()>=499?0:40),status:"Confirmed",items:cart};orders.unshift(order);localStorage.setItem("freshbiteOrders",JSON.stringify(orders));cart=[];save();closeCheckout();toast("Order placed successfully 🎉");showAccount();}
function showAccount(){document.getElementById("accountContent").innerHTML=`<div class="account-box"><p>Welcome back, <strong>Food Lover!</strong></p><h3>Recent Orders</h3>${orders.length?orders.slice(0,5).map(o=>`<div class="order"><strong>Order #${o.id}</strong><br><small>${o.date} · ${o.status}</small><br>Total: <strong>${money(o.total)}</strong><br>📍 ${o.address}</div>`).join(""):"<p class='empty'>No orders yet.</p>"}</div>`;document.getElementById("accountModal").classList.remove("hidden");}
function closeAccount(){document.getElementById("accountModal").classList.add("hidden");}
function submitContact(e){e.preventDefault();e.target.reset();toast("Thanks! We'll get back to you soon.");}
function toggleNav(){document.getElementById("mainNav").classList.toggle("open");}

document.addEventListener("DOMContentLoaded",()=>{renderRestaurants();renderMenu();updateCartCount();});
window.addEventListener("click",e=>{if(e.target.classList.contains("modal"))e.target.classList.add("hidden")});
