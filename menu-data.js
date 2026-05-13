// Menu data + renderer
const MENU = [
  { id:'suppen', label:'Suppen', labelEn:'Soups', groups:[
    { title:'Misosuppe', sub:'Algen, Miso, Pilze', items:[
      {n:'1', name:'Miso · Tofu', veg:true, price:'5.20'},
      {n:'2', name:'Miso · Lachs', price:'6.90'},
    ]},
    { title:'Kokosmilchsuppe', sub:'Gemüse, Basilikum, Pilze', items:[
      {n:'3', name:'Kokos · Tofu', veg:true, price:'5.50'},
      {n:'4', name:'Kokos · Hühnerfleisch', price:'6.50'},
      {n:'5', name:'Kokos · Garnele', price:'6.90'},
    ]},
  ]},
  { id:'salate', label:'Salate', labelEn:'Salads', groups:[
    { items:[
      {n:'6', name:'Seetang-Salat', veg:true, desc:'eingelegter dünner Seetangsalat', price:'5.90'},
      {n:'7', name:'Avocado-Salat', desc:'Avocado, Mix-Salat, Tomate, Gurke, Algen, Sesamdressing mit Lachs', price:'9.00'},
      {n:'8', name:'Mango-Salat', desc:'Mangostreifen, Mixsalat, Sesamdressing mit Rindfleisch', price:'8.50'},
      {n:'9', name:'Edamame', veg:true, desc:'blanchierte Sojabohnen mit Salz', price:'5.50'},
    ]},
  ]},
  { id:'vorspeisen', label:'Vorspeisen', labelEn:'Starters', groups:[
    { items:[
      {n:'10', name:'Vegetarische Frühlingsrolle · 6 Stück', veg:true, desc:'gebackene Teigrollen mit Sojasprossen und Gemüse', price:'4.50'},
      {n:'11', name:'Frühlingsrolle · 2 Stück', desc:'Reispapier, Schweinefleisch, Garnelen, Möhren, Ei, Morcheln, Glasnudeln', price:'5.90'},
      {n:'12', name:'Gebackene Wantan · 3 Stück', desc:'gefüllte Teigtaschen mit Schweinefleisch und Garnelen', price:'5.00'},
      {n:'13', name:'Green Rice Prawns · 2 Stück', desc:'Panierte Großgarnele in Klebereis mit Spezialsoße', price:'6.50'},
      {n:'14', name:'Gyoza · 5 Stück', desc:'japanische Teigtaschen mit Hühnerfleischfüllung', price:'6.50'},
      {n:'15', name:'Gyoza Vegetarisch · 5 Stück', veg:true, desc:'mit Gemüsefüllung', price:'6.50'},
      {n:'16', name:'Sommerrollen · Tofu · 2 Stück', veg:true, desc:'Reispapier mit Salat, Ei, Reisnudeln, Koriander', price:'5.50'},
      {n:'17', name:'Sommerrollen · Garnele · 2 Stück', price:'6.50'},
    ]},
  ]},
  { id:'hauptgerichte', label:'Hauptgerichte', labelEn:'Mains', groups:[
    { title:'Pho', sub:'Vietnamesische Nudelsuppe mit Reisbandnudeln, Koriander, Zwiebeln, Kräutern', items:[
      {n:'21', name:'Pho · Hühnerfleisch', price:'14.90'},
      {n:'22', name:'Pho · Rindfleisch', price:'14.90'},
    ]},
    { title:'Gebratene Reisbandnudeln', sub:'Pakchoi, Sojasprossen, Möhren, Röstzwiebeln, Erdnüsse', items:[
      {n:'30', name:'Tofu', veg:true, price:'13.50'},
      {n:'31', name:'Hühnerfleisch', price:'13.90'},
      {n:'32', name:'Gebackenes Hühnerfleisch', price:'14.90'},
      {n:'33', name:'Rindfleisch', price:'15.90'},
      {n:'34', name:'Riesengarnele', price:'17.90'},
      {n:'35', name:'Ente', price:'17.90'},
    ]},
    { title:'Gebratene Udonnudeln', sub:'Pilze, Pakchoi, Karotten, Sojasprossen, Erdnüsse', items:[
      {n:'40', name:'Tofu', veg:true, price:'13.90'},
      {n:'41', name:'Hühnerfleisch', price:'14.50'},
      {n:'42', name:'Rindfleisch', price:'16.90'},
      {n:'43', name:'Riesengarnele', price:'17.90'},
    ]},
    { title:'Udon-Bowl · Rotes Curry', sub:'Wildkräuter, Gurke, Avocado, Mango, Cherry, Erdnüsse', items:[
      {n:'50', name:'Tofu', veg:true, price:'13.90'},
      {n:'51', name:'Hühnerfleisch', price:'14.50'},
      {n:'52', name:'Rindfleisch', price:'16.90'},
      {n:'53', name:'Riesengarnele', price:'17.90'},
    ]},
    { title:'Rotes Curry', sub:'Pilze, Zucchini, Paprika, Bohnen, Thaibasilikum, Reis', items:[
      {n:'60', name:'Tofu', veg:true, price:'13.90'},
      {n:'63', name:'Hühnerfleisch', price:'14.50'},
      {n:'64', name:'Gebackenes Hühnerfleisch', price:'15.50'},
      {n:'65', name:'Rindfleisch', price:'16.90'},
      {n:'66', name:'Riesengarnele', price:'17.90'},
      {n:'67', name:'Ente', price:'17.90'},
      {n:'68', name:'Lachs', price:'18.90'},
    ]},
    { title:'Erdnuss-Curry', sub:'Pilze, Brokkoli, Paprika, Zucchini, Zwiebeln, Reis', items:[
      {n:'70', name:'Tofu', veg:true, price:'13.90'},
      {n:'73', name:'Hühnerfleisch', price:'14.50'},
      {n:'75', name:'Rindfleisch', price:'16.90'},
      {n:'76', name:'Riesengarnele', price:'17.90'},
      {n:'78', name:'Lachs', price:'18.90'},
    ]},
    { title:'Gemischter Salat · Bowl', sub:'Wildkräuter, Avocado, Edamame, Cherry, Mango, Sesam, Sushi-Reis', items:[
      {n:'80', name:'Tofu', veg:true, price:'13.50'},
      {n:'81', name:'Gebackenes Hühnerfleisch', price:'14.90'},
      {n:'82', name:'Garnele', price:'17.90'},
      {n:'83', name:'Ente', price:'17.90'},
      {n:'84', name:'Lachs', price:'17.90'},
      {n:'85', name:'Thunfisch', price:'17.90'},
      {n:'86', name:'Aal', price:'19.90'},
    ]},
  ]},
  { id:'sushi', label:'Sushi', labelEn:'Sushi', groups:[
    { title:'Nigiri · 2 Stück', items:[
      {n:'201', name:'Sake', price:'4.50'}, {n:'202', name:'Newyork Sake', price:'5.00'},
      {n:'203', name:'Hamachi', price:'5.20'}, {n:'204', name:'Maguro', price:'5.20'},
      {n:'205', name:'Hokkogai', price:'5.50'}, {n:'206', name:'Ikura', price:'5.30'},
      {n:'207', name:'Hotategai', price:'5.50'}, {n:'208', name:'Kani', price:'3.80'},
      {n:'209', name:'Oktopus', price:'4.50'}, {n:'210', name:'Tintenfisch', price:'4.50'},
      {n:'211', name:'Ebi', price:'4.50'}, {n:'212', name:'Unagi', price:'5.70'},
      {n:'213', name:'Avocado', veg:true, price:'3.90'}, {n:'214', name:'Kürbis', veg:true, price:'3.90'},
      {n:'215', name:'Tofu', veg:true, price:'3.90'}, {n:'216', name:'Omelette', price:'3.90'},
      {n:'217', name:'Mushroom', veg:true, price:'4.20'},
    ]},
    { title:'Maki · 6 Stück', items:[
      {n:'301', name:'Sake', price:'4.50'}, {n:'302', name:'Sake Avocado', price:'5.50'},
      {n:'303', name:'Tekka', price:'5.00'}, {n:'304', name:'Tekka Avocado', price:'6.00'},
      {n:'305', name:'California', price:'4.00'}, {n:'306', name:'Spicy Tuna', price:'4.00'},
      {n:'307', name:'Ebi Avocado', price:'6.00'}, {n:'308', name:'Unagi', price:'6.00'},
      {n:'309', name:'Kappa', veg:true, price:'4.00'}, {n:'310', name:'Avocado', veg:true, price:'4.20'},
      {n:'311', name:'Kanpyo', veg:true, price:'4.20'}, {n:'312', name:'Shinko', veg:true, price:'4.20'},
    ]},
    { title:'Inside-Out · 8 Stück', items:[
      {n:'401', name:'Yakitori Roll', desc:'gegrilltes Hähnchen, Avocado, Sesam', price:'9.50'},
      {n:'402', name:'California Roll', desc:'Surimi, Avocado, Sesam', price:'8.50'},
      {n:'403', name:'Shake Roll', desc:'Lachs, Avocado, Fischrogen', price:'10.50'},
      {n:'404', name:'Ebi Roll', desc:'Garnele, Avocado, Fischrogen', price:'10.50'},
      {n:'405', name:'Maguro Roll', desc:'Thunfisch, Avocado, Fischrogen', price:'11.50'},
      {n:'406', name:'Salmon Tempura Roll', desc:'Tempura, Lachs, Avocado, Mayonnaise', price:'11.50'},
      {n:'407', name:'Ebi Tempura Roll', desc:'Tempura, Ebi, Avocado, Mayonnaise', price:'11.50'},
      {n:'408', name:'Unagi Roll', desc:'gegrillter Aal, eingelegter Kürbis, Rettich', price:'12.50'},
      {n:'409', name:'Vegetarian Beauty', veg:true, desc:'Mango, Spargel, Frischkäse, Sesam', price:'9.50'},
      {n:'410', name:'Vegie Lover', veg:true, desc:'Avocado, Gurke, Rettich, Kürbis', price:'8.00'},
    ]},
    { title:'IKIGAI Spezial · 8 Stück', items:[
      {n:'T1', name:'Philadelphia Roll', desc:'Mango, Gurke, Garnele, Räucherlachsmantel, Meerrettich', price:'15.00'},
      {n:'T2', name:'Green Caterpillar Roll', desc:'Garnele, Gurke, Mango, Avocadomantel, Spezialsoße, Sesam', price:'15.00'},
      {n:'T3', name:'Kalani Roll', desc:'gegrillte Lachshaut, Ebi-Avocado-Mantel, Spezialsoße', price:'15.00'},
      {n:'T4', name:'Tazuna Roll', desc:'Garnele, Avocado, Gurke, Lachs-Thunfisch-Mantel', price:'15.00'},
      {n:'T5', name:'Dragon Roll', desc:'Garnele, Avocado, Gurke, Aal-Mantel, Spezialsoße, Sesam', price:'17.90'},
      {n:'T6', name:'Tortoise Roll', desc:'gegrillte Lachshaut, Avocado, flambierter Lachs', price:'17.90'},
      {n:'T7', name:'Tiger Roll', desc:'Mango, Spargel, Lachs, flambierter Käse, Wasabi-Creme', price:'17.90'},
      {n:'T8', name:'Phoenix Roll', desc:'Tempura-Garnelen, Avocado, flambierter Lachs', price:'17.90'},
    ]},
    { title:'Sashimi', items:[
      {n:'S1', name:'Shake Sashimi · Lachs · 6 Stück', price:'13.90'},
      {n:'S2', name:'Tekka Sashimi · Thunfisch · 6 Stück', price:'15.90'},
      {n:'S3', name:'Sashimi Deluxe · 15 Stück', desc:'gemischte Fischsorten, Muscheln, Garnele', price:'30.00'},
      {n:'S4', name:'Salmon Tataki · 4 Stück', desc:'flambiert, Tobiko, Sesam, Orange-Ponzu', price:'10.90'},
      {n:'S5', name:'Tuna Tataki · 4 Stück', desc:'flambiert, Tobiko, Sesam, Orange-Ponzu', price:'11.90'},
    ]},
    { title:'IKIGAI Mix-Menüs', items:[
      {n:'M1', name:'Maki Set', desc:'6 Avocado · 6 Lachs · 6 Thunfisch', price:'13.00'},
      {n:'M2', name:'Lachs Only', desc:'8 Inside-Out · 6 Maki · 2 Nigiri', price:'19.00'},
      {n:'M3', name:'Nigiri Crush', desc:'2 Lachs · 2 Thun · 2 Ebi · Misosuppe', price:'18.00'},
      {n:'M4', name:'Green Harmony', veg:true, desc:'8 Vegie Inside-Out · 6 Gurke · 6 Avocado', price:'16.00'},
      {n:'M5', name:'Tokyo', desc:'8 Ebi Tempura · 2 Nigiri', price:'16.00'},
      {n:'M6', name:'Samurai', desc:'8 Lachs Roll · 5 Crunchy · 2 Nigiri', price:'20.00'},
      {n:'M7', name:'Sakura', veg:true, desc:'5 Vegie Crunchy · 8 Vegie Inside-Out · 2 Avocado Nigiri', price:'19.00'},
      {n:'M8', name:'Konoha', desc:'5 Inferno · 6 Maki Lachs · Sashimi', price:'20.00'},
      {n:'M9', name:'Platte · 2 Personen', desc:'nach Empfehlung des Chefs', price:'45.00'},
      {n:'M10', name:'Platte · 4 Personen', desc:'nach Empfehlung des Chefs', price:'90.00'},
    ]},
  ]},
  { id:'desserts', label:'Desserts', labelEn:'Desserts', groups:[
    { items:[
      {n:'501', name:'Mochi Eis', desc:'2 japanische Eisbällchen mit Obst', price:'6.50'},
      {n:'502', name:'Gebackene Banane', desc:'mit Kokosraspeln, Obst, Honig', price:'6.50'},
      {n:'503', name:'Mango-Kokos Panna Cotta', desc:'Mango, Kokos, Sesam', price:'6.50'},
    ]},
  ]},
  { id:'extras', label:'Extras & Saucen', labelEn:'Extras & Sauces', groups:[
    { items:[
      {n:'', name:'Sesamreis', price:'3.00'},
      {n:'', name:'Japanischer Sushi-Reis', price:'4.50'},
      {n:'', name:'Süßkartoffel Pommes', price:'4.50'},
      {n:'', name:'Kartoffel Pommes', price:'4.00'},
      {n:'', name:'Reisbandnudeln gekocht', price:'3.50'},
      {n:'', name:'Mayonnaise', price:'1.50'},
      {n:'', name:'Unagi Sauce', price:'2.20'},
      {n:'', name:'Wasabi-Mayo Sauce', price:'2.20'},
      {n:'', name:'Mango-Mayo Sauce', price:'2.20'},
      {n:'', name:'White House Sauce', price:'2.20'},
      {n:'', name:'Sushi-Ingwer extra', price:'1.50'},
      {n:'', name:'Wasabi extra', price:'1.00'},
    ]},
  ]},
];

function countItems(section) {
  return section.groups.reduce((a,g) => a + g.items.length, 0);
}

function renderTabs() {
  const tabs = document.getElementById('tabs');
  tabs.innerHTML = MENU.map((s,i) => `
    <button data-tab="${s.id}" class="${i===0?'active':''}">
      <span>${s.label}</span><span class="count">${String(countItems(s)).padStart(2,'0')}</span>
    </button>
  `).join('');
  tabs.querySelectorAll('button').forEach(b => {
    b.addEventListener('click', () => selectTab(b.dataset.tab));
  });
}

function renderPanels() {
  const panels = document.getElementById('panels');
  panels.innerHTML = MENU.map((s,i) => `
    <div class="menu-panel ${i===0?'':'hidden'}" data-panel="${s.id}">
      ${s.groups.map(g => `
        <div class="dish-group">
          ${g.title ? `<h3>${g.title}</h3>` : ''}
          ${g.sub ? `<p class="sub">${g.sub}</p>` : ''}
          ${g.items.map(it => `
            <div class="dish-row">
              <div class="dish-num">${it.n || ''}</div>
              <div class="dish-name">
                ${it.name}${it.veg?' <span class="veg">· vegetarisch</span>':''}
                ${it.desc?`<span class="desc">${it.desc}</span>`:''}
              </div>
              <div class="dish-price">${it.price} €</div>
            </div>
          `).join('')}
        </div>
      `).join('')}
      ${s.id==='sushi' ? `
        <div class="allergen-box">
          <strong style="color:var(--ink)">ALLERGENE & ZUSATZSTOFFE</strong><br>
          1 Glutenhaltige Getreide · 2 Krebstiere · 3 Eier · 4 Fisch · 5 Erdnüsse · 6 Sojabohnen · 7 Milch · 8 Sesam · 9 Sellerie · 10 Senf · 11 Schalenfrüchte · 12 Schwefeldioxid · 13 Lupinen · 14 Weichtiere · a Chinin · b Koffein · c Farbstoff · d Konservierungsstoffe
        </div>` : ''}
    </div>
  `).join('');
}

function selectTab(id) {
  document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab===id));
  document.querySelectorAll('[data-panel]').forEach(p => p.classList.toggle('hidden', p.dataset.panel!==id));
  const panel = document.querySelector(`[data-panel="${id}"]`);
  if (panel) {
    panel.animate([{opacity:0, transform:'translateY(12px)'},{opacity:1, transform:'none'}], {duration:450, easing:'cubic-bezier(.2,.7,.2,1)'});
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('tabs') && document.getElementById('panels')) {
    renderTabs();
    renderPanels();
  }
});
