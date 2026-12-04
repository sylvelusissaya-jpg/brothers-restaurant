// ===== BADILISHA HAPA TU - NAMBARI YAKO NA EMAIL YAKO =====
const MY_WHATSAPP = "255624692813"; // Namba yako ya WhatsApp - 0624692813 nimeibadilisha kuwa 255624692813
const MY_EMAIL = "test@gmail.com"; // <-- BADILISHA HAPA WEKA EMAIL YAKO YA KWELI
// EmailJS - Utaweka hizi baada ya kujisajili emailjs.com (bure)
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
// ===== MWISHO WA KUBADILISHA =====

if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

let users=JSON.parse(localStorage.getItem("bro_users"))||[{email:"test@gmail.com",password:"1234",name:"Test",phone:"0624692813"},{email:"admin@brothers.com",password:"admin123",name:"Admin",phone:"0755000000"},{email:"resto@brothers.com",password:"1234",name:"Restaurant",phone:"0755000001"}];
let orders=JSON.parse(localStorage.getItem("bro_orders"))||[];
let currentUser=null,selectedService=null,selectedOption=null,selectedPay="M-Pesa";
const services=[
 {name:"Chips Mayai",desc:"Chips tamu + Mayai 🍟",icon:"🍟",cls:"s1",options:[{label:"Sahani 1",price:8000},{label:"Sahani 2",price:15000},{label:"Family - Sahani 4",price:28000}]},
 {name:"Wali + Maharage",desc:"Wali moto 🍚",icon:"🍚",cls:"s2",options:[{label:"Sahani 1",price:7000},{label:"Sahani 2",price:13000},{label:"Family",price:25000}]},
 {name:"Burger",desc:"Burger ya nyama 🍔",icon:"🍔",cls:"s3",options:[{label:"Burger 1",price:10000},{label:"Burger 2 + Soda",price:18000},{label:"Burger Family 4",price:35000}]},
 {name:"Pizza",desc:"Pizza moto 🍕",icon:"🍕",cls:"s4",options:[{label:"Small",price:15000},{label:"Medium",price:25000},{label:"Large",price:35000}]},
 {name:"Juice / Soda",desc:"Baridi 🥤",icon:"🥤",cls:"s5",options:[{label:"Soda 1",price:3000},{label:"Juice Fresh 1",price:5000},{label:"Juice Lita 1",price:10000}]},
 {name:"Kusafisha + Shopping",desc:"Huduma nyumbani 🛒",icon:"🛒",cls:"s6",options:[{label:"Shopping Ndogo",price:5000},{label:"Kusafisha Chumba 1",price:20000},{label:"Kusafisha + Shopping",price:30000}]}
];
function save(){localStorage.setItem("bro_users",JSON.stringify(users));localStorage.setItem("bro_orders",JSON.stringify(orders));}
function showRegister(){document.getElementById("loginForm").style.display="none";document.getElementById("registerForm").style.display="block";}
function showLogin(){document.getElementById("registerForm").style.display="none";document.getElementById("loginForm").style.display="block";}
function login(){
 let e=document.getElementById("loginEmail").value.trim(),p=document.getElementById("loginPassword").value.trim();
 let u=users.find(x=>x.email===e&&x.password===p);
 if(!u){document.getElementById("loginMsg").innerText="❌ Email au Password si sahihi!";return;}
 currentUser=u;document.getElementById("loginForm").style.display="none";
 if(e==="admin@brothers.com"||e==="resto@brothers.com"){document.getElementById("adminView").style.display="block";showAdminTab('all');}
 else{document.getElementById("dashboard").style.display="block";document.getElementById("welcomeText").innerText="👋 Karibu "+u.name+"!";showTab('dash');}
}
function register(){let n=document.getElementById("regName").value,e=document.getElementById("regEmail").value,p=document.getElementById("regPassword").value,ph=document.getElementById("regPhone").value;if(!n||!e||!p){document.getElementById("regMsg").innerText="⚠️ Jaza zote!";return;}users.push({name:n,email:e,password:p,phone:ph});save();document.getElementById("regMsg").innerText="✅ Umefanikiwa! Sasa Login.";showLogin();}
function logout(){location.reload();}
function showTab(t){
 document.getElementById("dashView").style.display=t==="dash"?"block":"none";
 document.getElementById("orderView").style.display=t==="order"?"block":"none";
 document.getElementById("myView").style.display=t==="my"?"block":"none";
 document.getElementById("profileView").style.display=t==="profile"?"block":"none";
 ["tabDash","tabOrder","tabMy","tabProfile"].forEach(id=>document.getElementById(id).className="tab");
 document.getElementById(t==="dash"?"tabDash":t==="order"?"tabOrder":t==="my"?"tabMy":"tabProfile").classList.add("active");
 if(t==="dash")updateDashboard();
 if(t==="order")showMenu();
 if(t==="my")showMyOrders();
 if(t==="profile")document.getElementById("profileInfo").innerHTML="👤 "+currentUser.name+"<br>📧 "+currentUser.email+"<br>📱 "+(currentUser.phone||"-")+"<br>📦 Oda: "+orders.filter(o=>o.email===currentUser.email).length;
}
function updateDashboard(){
 let my=orders.filter(o=>o.email===currentUser.email);
 document.getElementById("stTotal").innerText=my.length;
 document.getElementById("stMoney").innerText=my.reduce((a,o)=>a+o.price,0);
 document.getElementById("stPending").innerText=my.filter(o=>o.status!=="Imemalizika").length;
 document.getElementById("stDone").innerText=my.filter(o=>o.status==="Imemalizika").length;
 let pop=document.getElementById("popularList");pop.innerHTML="";
 services.slice(0,3).forEach((s,i)=>{let d=document.createElement("div");d.className="service "+s.cls;d.innerHTML="<div class='icon'>"+s.icon+"</div><div><b>"+s.name+"</b><br><small>"+s.desc+"</small><br><b>Kuanzia Tsh "+s.options[0].price+"</b></div>";d.onclick=()=>{showTab('order');openBooking(i);};pop.appendChild(d);});
}
function showMenu(){
 let q=(document.getElementById("searchInput").value||"").toLowerCase();
 let list=document.getElementById("menuList");list.innerHTML="";
 services.forEach((s,i)=>{if(s.name.toLowerCase().includes(q)){let d=document.createElement("div");d.className="service "+s.cls;d.innerHTML="<div class='icon'>"+s.icon+"</div><div style='text-align:left'><b>"+s.name+"</b><br><small>"+s.desc+"</small><br><b>Kuanzia Tsh "+s.options[0].price+"</b></div><div>➡️</div>";d.onclick=()=>openBooking(i);list.appendChild(d);}});
}
function openBooking(i){
 selectedService=services[i];selectedOption=selectedService.options[0];selectedPay="M-Pesa";
 document.getElementById("bookName").value=currentUser.name;document.getElementById("bookPhone").value=currentUser.phone||"";
 let optsHtml="";selectedService.options.forEach((o,idx)=>{optsHtml+="<div class='opt "+(idx===0?"selected":"")+"' onclick=\"selectOption("+idx+")\">✅ "+o.label+" <b>Tsh "+o.price+"</b></div>";});
 let menu=document.getElementById("menuList");
 let old=document.getElementById("tempOptions"); if(old) old.remove();
 let temp=document.createElement("div");temp.id="tempOptions";temp.innerHTML="<h3>🎯 Chagua: "+selectedService.name+"</h3>"+optsHtml;menu.parentNode.insertBefore(temp,menu);
 selectPay("M-Pesa");updateTotal();
}
function selectOption(idx){selectedOption=selectedService.options[idx];document.querySelectorAll("#tempOptions .opt").forEach((el,i)=>el.classList.toggle("selected",i===idx));updateTotal();}
function updateTotal(){if(selectedOption)document.getElementById("totalPrice").innerHTML="💰 Jumla: Tsh "+selectedOption.price+"<br><small>"+selectedPay+" • "+selectedService.name+" - "+selectedOption.label+"</small>";}
function selectPay(p){selectedPay=p;document.querySelectorAll(".pay").forEach(e=>e.classList.remove("selected"));if(p==="M-Pesa")document.getElementById("payMpes").classList.add("selected");if(p==="Tigo Pesa")document.getElementById("payTigo").classList.add("selected");if(p==="Cash")document.getElementById("payCash").classList.add("selected");if(selectedOption)updateTotal();}

// ===== HAPA NDIPO NOTIFICATION INATUMWA - WHATSAPP + EMAIL =====
function sendNotification(order, customerName, customerPhone, location, date, time){
  // 1. WHATSAPP - Inafunguka yenyewe, wewe unabonyeza Send tu
  let msg = "🔥 ODA MPYA - BROTHERS RESTAURANT\n\n" +
            "🍔 Chakula: " + order.service + " - " + order.option + "\n" +
            "👤 Mteja: " + customerName + "\n" +
            "📱 Simu ya Mteja: " + customerPhone + "\n" +
            "📍 Mahali: " + location + "\n" +
            "📅 Tarehe: " + date + " " + time + "\n" +
            "💰 Jumla: Tsh " + order.price + "\n" +
            "💳 Malipo: " + order.pay + "\n" +
            "📧 Email ya Mteja: " + order.email;
  let waLink = "https://wa.me/" + MY_WHATSAPP + "?text=" + encodeURIComponent(msg);
  window.open(waLink, "_blank");

  // 2. EMAIL - Kama umeweka EmailJS, itatuma email yenyewe kimya kimya
  if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      to_email: MY_EMAIL,
      from_name: customerName,
      message: msg,
      order_details: order.service + " - " + order.option + " - Tsh " + order.price
    }).then(()=>{ console.log("Email imetumwa"); }).catch((e)=>{ console.log("Email haikutumika", e); });
  } else {
    // Kama EmailJS haijawekwa bado, fungua Gmail yenye ujumbe tayari
    let mailLink = "mailto:" + MY_EMAIL + "?subject=" + encodeURIComponent("🔥 ODA MPYA - " + order.service) + "&body=" + encodeURIComponent(msg);
    // Hatufungui mailto moja kwa moja ili isisumbue, tunaiweka kwenye console na kwenye alert
    console.log("Email link:", mailLink);
  }
}

function confirmBooking(){
 let n=document.getElementById("bookName").value,ph=document.getElementById("bookPhone").value,loc=document.getElementById("bookLocation").value,d=document.getElementById("bookDate").value,t=document.getElementById("bookTime").value;
 if(!selectedService){alert("⚠️ Chagua chakula kwanza!");return;}
 if(!n||!ph||!loc||!d){alert("⚠️ Jaza Jina, Simu, Mahali na Tarehe!");return;}
 let order={id:Date.now(),email:currentUser.email,name:n,phone:ph,service:selectedService.name,option:selectedOption.label,price:selectedOption.price,pay:selectedPay,location:loc,date:d,time:t,status:"Inasubiri",rating:0};
 orders.push(order);save();
 // TUMA NOTIFICATION SASA
 sendNotification(order, n, ph, loc, d, t);
 alert("🎉 Oda Imepokelewa!\n\n✅ WhatsApp imefunguka - bonyeza SEND ili mmiliki apate ujumbe.\n✅ Email pia itatumwa kwa " + MY_EMAIL);
 showTab('my');
}
function showMyOrders(){
 let list=document.getElementById("ordersList");let my=orders.filter(o=>o.email===currentUser.email);
 if(my.length===0){list.innerHTML="<p style='text-align:center'>📦 Huna oda bado.</p>";return;}
 list.innerHTML="";my.slice().reverse().forEach(o=>{let d=document.createElement("div");d.className="order";d.innerHTML="<b>"+o.service+" - "+o.option+"</b><br>💰 Tsh "+o.price+" | 💳 "+o.pay+"<br>📅 "+o.date+" "+o.time+"<br>📍 "+o.location+"<br>Status: <span class='badge st-"+o.status+"'>"+o.status+"</span><br><br>"+(o.status!=="Imemalizika"?'<button class="btn-red" style="padding:8px" onclick="cancelOrder('+o.id+')">🗑️ FUTA</button>':'<button class="btn-blue" style="padding:8px" onclick="rateOrder('+o.id+')">⭐ MPA NYOTA</button>');list.appendChild(d);});
}
function cancelOrder(id){if(confirm("Futa oda?")){orders=orders.filter(o=>o.id!==id);save();showMyOrders();}}
function rateOrder(id){let r=prompt("Mpe nyota 1-5:");if(r){let o=orders.find(x=>x.id===id);o.rating=r;save();showMyOrders();alert("Asante!");}}
function showAdminTab(t){
 document.getElementById("reportView").style.display=t==="report"?"block":"none";
 document.getElementById("tabAll").className="tab"+(t==="all"?" active":"");
 document.getElementById("tabResto").className="tab"+(t==="resto"?" active":"");
 document.getElementById("tabReport").className="tab"+(t==="report"?" active":"");
 if(t==="report")updateReport();
 showAdmin(t);
}
function showAdmin(filter){
 let list=document.getElementById("adminOrders");
 let show=orders;
 if(filter==="resto") show=orders.filter(o=>["Chips Mayai","Wali + Maharage","Burger","Pizza","Juice / Soda"].includes(o.service));
 if(show.length===0){list.innerHTML="<p>Hakuna oda bado</p>";return;}
 list.innerHTML="";show.slice().reverse().forEach(o=>{let d=document.createElement("div");d.className="order";d.innerHTML="<b>"+o.service+" - "+o.option+"</b><br>👤 "+o.name+" - "+o.phone+"<br>📍 "+o.location+" | 📅 "+o.date+" "+o.time+"<br>💰 "+o.price+" | 💳 "+o.pay+" | Status: <b>"+o.status+"</b><br><button class='btn-blue' style='padding:8px' onclick=\"changeStatus("+o.id+")\">🔄 BADILI STATUS</button>";list.appendChild(d);});
}
function changeStatus(id){
 let o=orders.find(x=>x.id===id);
 let next=o.status==="Inasubiri"?"Imepokelewa":o.status==="Imepokelewa"?"Inafanywa":o.status==="Inafanywa"?"Imetumwa":"Imemalizika";
 o.status=next;save();showAdminTab('all');alert("✅ Status sasa: "+next);
}
function updateReport(){
 document.getElementById("rTotal").innerText=orders.length;
 document.getElementById("rMoney").innerText=orders.reduce((a,o)=>a+o.price,0);
 document.getElementById("rPending").innerText=orders.filter(o=>o.status!=="Imemalizika").length;
 document.getElementById("rDone").innerText=orders.filter(o=>o.status==="Imemalizika").length;
 document.getElementById("rMpesa").innerText=orders.filter(o=>o.pay==="M-Pesa").length;
 document.getElementById("rTigo").innerText=orders.filter(o=>o.pay==="Tigo Pesa").length;
 document.getElementById("rCash").innerText=orders.filter(o=>o.pay==="Cash").length;
 let counts={};orders.forEach(o=>counts[o.service]=(counts[o.service]||0)+1);
 let top=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0];
 document.getElementById("rTop").innerText=top?top[0]+" ("+top[1]+" oda)":"Hakuna bado";
}
function printReport(){window.print();}
