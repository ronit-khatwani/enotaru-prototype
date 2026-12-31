const spec = {"slug": "enotaru", "company": "eNotaru", "brand": "Gather List", "kind": "social", "dark": "#4C2841", "accent": "#FFD9E9", "source": "https://enotaru.in/faq", "purpose": "Event invitation planning with guest RSVP coordination.", "hero": "The celebration", "value": "3", "caption": "Invitations to review", "section": "Guest list", "done": "Confirmed", "action": "Confirm RSVP", "unit": "", "items": [{"title": "Aarav & family", "meta": "Wedding · 4 guests", "amount": 4.0, "detail": "Review invitation details and record an RSVP locally. No WhatsApp is sent.", "display": "4 guests"}, {"title": "Mira Shah", "meta": "Reception · 2 guests", "amount": 2.0, "detail": "Review household count, dietary notes and response status.", "display": "2 guests"}, {"title": "Dev Patel", "meta": "Ceremony · 1 guest", "amount": 1.0, "detail": "Set attendance confirmation and include an optional guest note.", "display": "1 guest"}]};
function initial(){return {items:spec.items.map((i,id)=>({...i,id,done:false,note:'',quantity:0})),history:[]}}
function reduce(state,action){
 if(action.type==='reset')return initial();
 if(!['complete','undo'].includes(action.type)||!state.items.some(i=>i.id===action.id))return state;
 const quantity=Math.min(20,Math.max(1,Math.floor(Number(action.quantity)||1)));
 const items=state.items.map(i=>i.id===action.id?(action.type==='undo'?{...i,done:false,quantity:0,note:''}:{...i,done:true,quantity:spec.kind==='commerce'?quantity:1,note:String(action.note||'').slice(0,280)}):i);
 return {items,history:[...state.history,{id:action.id,type:action.type}]};
}
function summary(state){
 const done=state.items.filter(i=>i.done);return {done:done.length,pending:state.items.length-done.length,quantity:done.reduce((n,i)=>n+i.quantity,0),total:Math.round(done.reduce((n,i)=>n+i.amount*i.quantity,0)*100)/100}
}
function filterItems(state,query='',filter='All'){
 const q=String(query).trim().toLowerCase();return state.items.filter(i=>(filter==='All'||(filter==='Done'?i.done:!i.done))&&[i.title,i.meta,i.detail,i.note].some(s=>s.toLowerCase().includes(q)));
}
module.exports={spec,initial,reduce,summary,filterItems};
