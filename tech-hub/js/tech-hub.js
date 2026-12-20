const resources = [
  {name:"Ubuntu",category:"linux",icon:"UB",description:"A popular Linux distribution for desktops, servers and cloud systems.",url:"https://ubuntu.com/"},
  {name:"Linux Mint",category:"linux",icon:"LM",description:"A friendly desktop Linux distribution with a familiar interface.",url:"https://linuxmint.com/"},
  {name:"Debian",category:"linux",icon:"DE",description:"A stable, community-developed Linux distribution.",url:"https://www.debian.org/"},
  {name:"Fedora",category:"linux",icon:"FE",description:"A modern Linux distribution featuring new open-source technologies.",url:"https://fedoraproject.org/"},
  {name:"Arch Linux",category:"linux",icon:"AR",description:"A flexible, lightweight distribution for users who like control.",url:"https://archlinux.org/"},
  {name:"Raspberry Pi",category:"raspberry-pi",icon:"π",description:"Official home of Raspberry Pi computers, accessories and projects.",url:"https://www.raspberrypi.com/"},
  {name:"Raspberry Pi Documentation",category:"raspberry-pi",icon:"DOC",description:"Official guides for setting up and using Raspberry Pi devices.",url:"https://www.raspberrypi.com/documentation/"},
  {name:"Raspberry Pi Imager",category:"raspberry-pi",icon:"IMG",description:"Install operating systems onto SD cards and other storage.",url:"https://www.raspberrypi.com/software/"},
  {name:"Docker",category:"homelab",icon:"DK",description:"Build, run and manage applications in containers.",url:"https://www.docker.com/"},
  {name:"Home Assistant",category:"homelab",icon:"HA",description:"Open-source home automation and smart-home control.",url:"https://www.home-assistant.io/"},
  {name:"Proxmox",category:"homelab",icon:"PX",description:"A platform for managing virtual machines and containers.",url:"https://www.proxmox.com/"},
  {name:"TrueNAS",category:"homelab",icon:"TN",description:"A storage platform for building a home or business NAS.",url:"https://www.truenas.com/"},
  {name:"Arduino",category:"hardware",icon:"AR",description:"Electronics boards and tools for interactive hardware projects.",url:"https://www.arduino.cc/"},
  {name:"iFixit",category:"hardware",icon:"IF",description:"Repair guides, teardowns and practical hardware information.",url:"https://www.ifixit.com/"},
  {name:"GitHub",category:"websites",icon:"GH",description:"Explore, host and collaborate on software projects.",url:"https://github.com/"},
  {name:"DistroWatch",category:"websites",icon:"DW",description:"Discover Linux distributions and read distribution news.",url:"https://distrowatch.com/"},
  {name:"Linux Journey",category:"websites",icon:"LJ",description:"A beginner-friendly interactive introduction to Linux.",url:"https://linuxjourney.com/"},
  {name:"AlternativeTo",category:"websites",icon:"AT",description:"Find alternatives to apps and software you already use.",url:"https://alternativeto.net/"}
];
const grid=document.querySelector("#resource-grid"),search=document.querySelector("#search"),filters=document.querySelector("#filters"),count=document.querySelector("#result-count"),empty=document.querySelector("#empty-state");
let activeCategory="all";
function render(){
 const term=search.value.trim().toLowerCase();
 const shown=resources.filter(item=>(activeCategory==="all"||item.category===activeCategory)&&`${item.name} ${item.description} ${item.category}`.toLowerCase().includes(term));
 grid.innerHTML=shown.map(item=>`<article class="resource-card"><div class="card-top"><span class="resource-icon" aria-hidden="true">${item.icon}</span><span class="category-tag">${item.category.replace("-"," ")}</span></div><h3>${item.name}</h3><p>${item.description}</p><a class="card-link" href="${item.url}" target="_blank" rel="noopener noreferrer">Visit official website ↗</a></article>`).join("");
 count.textContent=`${shown.length} RESOURCE${shown.length===1?"":"S"}`;empty.hidden=shown.length!==0;grid.hidden=shown.length===0;
}
filters.addEventListener("click",event=>{const button=event.target.closest("button[data-category]");if(!button)return;activeCategory=button.dataset.category;filters.querySelectorAll(".filter").forEach(item=>item.classList.toggle("active",item===button));render();});
search.addEventListener("input",render);
document.querySelector("#clear-search").addEventListener("click",()=>{search.value="";activeCategory="all";filters.querySelectorAll(".filter").forEach(item=>item.classList.toggle("active",item.dataset.category==="all"));render();});
document.addEventListener("keydown",event=>{if(event.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){event.preventDefault();search.focus();}});
render();