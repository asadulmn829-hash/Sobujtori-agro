// পাবলিক ওয়েবসাইট: ডেমো পণ্য স্থানীয়ভাবে দেখায়। স্থায়ী পণ্য ও অর্ডারের জন্য Firebase সংযোগ প্রয়োজন।
const demoProducts = [
 {name:"সবজির চারা",description:"মৌসুম অনুযায়ী উন্নত মানের সবজির চারা।",price:"দাম জানতে যোগাযোগ করুন",image:"https://images.unsplash.com/photo-149删菜?auto=format&fit=crop&w=800&q=80"},
 {name:"পেঁপের চারা",description:"পেঁপে চাষের জন্য চারা সরবরাহ।",price:"দাম জানতে যোগাযোগ করুন",image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80"},
 {name:"কৃষি উপকরণ",description:"বীজ ও কৃষি উপকরণ সম্পর্কে জানতে যোগাযোগ করুন।",price:"দাম জানতে যোগাযোগ করুন",image:"https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80"}
];
const grid=document.querySelector("#productGrid");
if(grid){grid.innerHTML=demoProducts.map(p=>`<article class="product"><img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'"><div class="pad"><h3>${p.name}</h3><p>${p.description}</p><div class="price">${p.price}</div><p><a class="btn" href="https://wa.me/8801751108062?text=${encodeURIComponent(p.name+' সম্পর্কে জানতে চাই')}">অর্ডার/জানতে চাই</a></p></div></article>`).join("");}
document.querySelector("#year")?.append(new Date().getFullYear());