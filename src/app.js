const products=[
['Baby Welcoming Set','Baby Essentials','₦20,000','fa-gift','NEW'],
['Baby Bath Tub','Baby Essentials','₦12,000','fa-bath',''],
['Children Drawer','Baby Essentials','₦18,000','fa-box-open',''],
['Baby Cream','Baby Care','₦3,500','fa-baby',''],
['Kids School Bag','Back to School','₦15,500','fa-briefcase','POPULAR'],
['Smart Kids Dress','Kids Clothing','₦28,500','fa-child-dress','NEW'],
['Toddler Outfit','Kids Clothing','₦18,000','fa-shirt',''],
['Learning Toy','Toys & Games','₦14,500','fa-puzzle-piece',''],
['Teddy Bear','Toys & Games','₦16,000','fa-paw',''],
['Kids Accessories','Accessories','₦7,500','fa-ribbon',''],
['Classic T-Shirt','Adult Wears','₦12,500','fa-shirt',''],
['Adult Jeans','Adult Wears','₦16,000','fa-jeans','']
];
const grid=document.getElementById('productGrid');
let count=0;
function render(list=products){
 grid.innerHTML=list.map((p,i)=>`<article class="product">
 <div class="product-img"><i class="fa-solid ${p[3]}"></i>${p[4]?`<span class="badge">${p[4]}</span>`:''}<button class="heart"><i class="fa-regular fa-heart"></i></button></div>
 <div class="product-body"><small>${p[1]}</small><h4>${p[0]}</h4><div class="stars">★★★★★ <span style="color:#7a8796">(24)</span></div><div class="price">${p[2]}</div><button class="add" data-name="${p[0]}"><i class="fa-solid fa-plus"></i> ADD TO CART</button></div>
 </article>`).join('');
 document.querySelectorAll('.add').forEach(b=>b.onclick=()=>{count++;document.querySelectorAll('.actions em').forEach(e=>e.textContent=count);});
}
render();
document.querySelectorAll('.chips button').forEach(btn=>btn.onclick=()=>{
 document.querySelectorAll('.chips button').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');
 const value=btn.textContent.trim();
 render(value==='All'?products:products.filter(p=>p[1].toLowerCase().includes(value.toLowerCase()) || (value==='Adult'&&p[1].includes('Adult')));
});
document.querySelector('.menu').onclick=()=>alert('Mobile menu: Home • Baby & Kids • Adult Wears • Toys & Accessories • Back to School • Contact');
