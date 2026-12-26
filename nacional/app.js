const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const form=document.getElementById("searchForm"),term=document.getElementById("term"),city=document.getElementById("city"),results=document.getElementById("resultados"),title=document.getElementById("resultTitle");
function search(){const q=term.value.trim(),c=city.value.trim();title.textContent=[q,c].filter(Boolean).join(" em ")||"Empresas no Brasil";results.hidden=false;results.scrollIntoView({behavior:"smooth",block:"start"});}
form?.addEventListener("submit",e=>{e.preventDefault();search();});
document.querySelectorAll("[data-term]").forEach(el=>el.addEventListener("click",e=>{if(el.tagName==="A")e.preventDefault();term.value=el.dataset.term;if(el.tagName==="A")search();else term.focus();}));
document.querySelectorAll("[data-city]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();city.value=a.dataset.city;document.getElementById("conteudo").scrollIntoView({behavior:"smooth"});term.focus();}));
document.getElementById("clearSearch")?.addEventListener("click",()=>{term.value="";city.value="";results.hidden=true;document.getElementById("term").focus();});