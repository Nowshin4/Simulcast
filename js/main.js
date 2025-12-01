// Simple client-side behaviors: render auctions, vehicle pages, handle deposit form (mock)
function $(sel){return document.querySelector(sel)}
function $all(sel){return Array.from(document.querySelectorAll(sel))}

function renderHome(){
  const f = $('#featured-list')
  f.innerHTML = ''
  Object.values(APP.vehicles).forEach(v=>{
    const card = document.createElement('article'); card.className='card'
    card.innerHTML = `
      <img class="vehicle-img" src="${v.images[0]}" alt="${v.make} ${v.model}">
      <h3>${v.year} ${v.make} ${v.model}</h3>
      <p class="small">Est: $${v.estimate[0]} - $${v.estimate[1]} • Lot ${v.lot}</p>
      <p class="mt"><a href="vehicle.html?id=${v.id}" class="btn-ghost">View vehicle</a></p>
    `
    f.appendChild(card)
  })
}

function renderAuctions(){
  const el = $('#auctions-list')
  el.innerHTML=''
  APP.auctions.forEach(a=>{
    const d = document.createElement('div'); d.className='card'
    d.innerHTML = `<h3>${a.title}</h3><p class="small">Starts: ${new Date(a.start).toLocaleString()}</p><p><a href="auction.html?id=${a.id}" class="btn-ghost">View auction</a></p>`
    el.appendChild(d)
  })
}

function renderAuctionDetail(id){
  const a = APP.auctions.find(x=>x.id===id)
  if(!a) return
  $('#auction-title').textContent = a.title
  $('#auction-start').textContent = new Date(a.start).toLocaleString()
  const list = $('#auction-vehicles'); list.innerHTML=''
  a.vehicles.forEach(vid=>{
    const v = APP.vehicles[vid]
    const li = document.createElement('div'); li.className='card'
    li.innerHTML = `<h4>${v.make} ${v.model} (${v.year})</h4><p class="small">Lot: ${v.lot}</p><p><a href="vehicle.html?id=${v.id}" class="btn-ghost">View vehicle</a></p>`
    list.appendChild(li)
  })
}

function renderVehicle(id){
  const v = APP.vehicles[id]
  if(!v) return
  $('#v-title').textContent = `${v.year} ${v.make} ${v.model}`
  $('#v-lot').textContent = `Lot: ${v.lot} • ${v.loc}`
  $('#v-est').textContent = `$${v.estimate[0]} - $${v.estimate[1]}`
  $('#v-deposit').textContent = `${Math.ceil(((v.estimate[0]+v.estimate[1])/2)*v.depositPct)}`
  $('#simulcast-frame').src = 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  const bh = $('#bid-history'); bh.innerHTML=''
  (APP.bids[v.id]||[]).forEach(b=>{
    const li = document.createElement('li'); li.textContent = `${b.user} • $${b.amount} • ${new Date(b.time).toLocaleString()}`
    bh.appendChild(li)
  })
  $('#pay-deposit').href = `deposit.html?vehicle=${v.id}`
}

function handleDepositForm(){
  const f = $('#deposit-form')
  if(!f) return
  f.addEventListener('submit', e=>{
    e.preventDefault()
    const vehicle = new URLSearchParams(location.search).get('vehicle')
    alert('Mock payment complete. Deposit recorded as pending for vehicle '+vehicle)
    location.href='payments-success.html'
  })
}

// Router-ish (basic)
function router(){
  const path = location.pathname.split('/').pop() || 'index.html'
  if(path==='index.html' || path===''){
    renderHome()
  } else if(path==='auctions.html'){
    renderAuctions()
  } else if(path==='auction.html'){
    const id = new URLSearchParams(location.search).get('id'); renderAuctionDetail(id)
  } else if(path==='vehicle.html'){
    const id = new URLSearchParams(location.search).get('id'); renderVehicle(id)
  } else if(path==='deposit.html'){
    handleDepositForm()
  }
}

window.addEventListener('DOMContentLoaded', ()=>{ router() })
