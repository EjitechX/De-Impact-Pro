/* Firebase Spark bridge. Images are stored as separate compressed Firestore documents. */
(function(){
  const cfg=window.DEIMPACT_FIREBASE_CONFIG;
  if(!firebase.apps.length) firebase.initializeApp(cfg);
  const auth=firebase.auth(), db=firebase.firestore();
  window.dpFirebase={auth,db};
  const KEY='deimpactpro_site_v1', MEDIA_KEYS=['logo','heroImage','aboutImage','promoImage','gallery1','gallery2','gallery3'];
  const doc=db.collection('site').doc('public'), media=db.collection('media');
  const origSet=localStorage.setItem.bind(localStorage), origGet=localStorage.getItem.bind(localStorage);
  let writing=false, ready=false, mediaCache={};
  function fixed(m){return Object.fromEntries(Object.entries(m).filter(([k])=>!k.startsWith('img_')))}
  function localData(){try{return JSON.parse(origGet(KEY)||'{}')}catch{return {}}}
  function saveLocal(d){writing=true;origSet(KEY,JSON.stringify(d));writing=false;window.dispatchEvent(new Event('deimpact:data-updated'))}
  function mergeAndPublish(content){saveLocal({...localData(),...content,...fixed(mediaCache)})}
  doc.onSnapshot(s=>{if(s.exists)mergeAndPublish(s.data());ready=true;window.dispatchEvent(new Event('deimpact:ready'))},e=>console.error('De-impact content sync:',e));
  media.onSnapshot(s=>{s.docChanges().forEach(change=>{if(change.type==='removed')delete mediaCache[change.doc.id];else mediaCache[change.doc.id]=change.doc.data().dataUrl});window.dpMedia=mediaCache;mergeAndPublish(fixed(mediaCache))},e=>console.error('De-impact image sync:',e));
  window.dpCreateBooking=async booking=>{const id=booking.id;await db.collection('bookings').doc(id).set(booking);return id};
  window.dpLoadAdminData=async()=>{const [c,b,m]=await Promise.all([doc.get(),db.collection('bookings').get(),media.get()]);const content=c.exists?c.data():{};const images={};m.docs.forEach(x=>images[x.id]=x.data().dataUrl);mediaCache=images;window.dpMedia=images;const bookings=b.docs.map(x=>({...x.data(),id:x.id}));saveLocal({...localData(),...content,...fixed(images),bookings});return localData()};
  window.dpSaveContent=async data=>{const clean={...data};delete clean.bookings;const uploads=[];for(const key of MEDIA_KEYS){const value=clean[key];if(typeof value==='string'&&value.startsWith('data:image/')){uploads.push(media.doc(key).set({dataUrl:value,updatedAt:firebase.firestore.FieldValue.serverTimestamp()}));delete clean[key];}}
    await Promise.all(uploads);await doc.set(clean,{merge:true});return true};
  window.dpUpdateBooking=async b=>{await db.collection('bookings').doc(String(b.id)).set(b,{merge:true})};
})();
