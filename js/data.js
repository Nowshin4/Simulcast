// Mock data for static preview
window.APP = {
  auctions: [
    {id:'auc-1', title:'Monthly Simulcast - Sept 30, 2025', start:'2025-09-30T14:00:00Z', vehicles:['veh-1','veh-2']}
  ],
  vehicles: {
    'veh-1': {id:'veh-1',make:'Toyota',model:'Corolla',year:2018,estimate:[8000,11000],lot:'L1001',loc:'Chittagong,BD',depositPct:0.1,images:['images/car1.jpg']},
    'veh-2': {id:'veh-2',make:'Honda',model:'Civic',year:2019,estimate:[10000,14000],lot:'L1002',loc:'Dhaka,BD',depositPct:0.12,images:['images/car2.jpg']}
  },
  bids: { 'veh-1': [{user:'sellerA',amount:9000,time:'2025-09-24T09:00:00Z'}] }
}
