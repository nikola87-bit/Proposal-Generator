function generate(){
const c=document.getElementById('client').value||'Voorbeeldorganisatie';
document.getElementById('out').innerHTML=`<div class="card">
<h2>Voorstel voor ${c}</h2>
<p>Dit is een generieke demo-brochure. Koppel later een AI-backend voor automatische research en generatie.</p>
</div>`;
}