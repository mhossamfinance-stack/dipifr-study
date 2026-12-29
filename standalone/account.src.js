// Accounts for the standalone site (Firebase). Bundled by build.sh into account.js. Setup steps are in README.md.
import {initializeApp} from 'firebase/app';
import {getAuth,connectAuthEmulator,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,updateProfile,sendPasswordResetEmail,signInWithPopup,GoogleAuthProvider,signOut,deleteUser,EmailAuthProvider,reauthenticateWithCredential,reauthenticateWithPopup} from 'firebase/auth';
import {getFirestore,connectFirestoreEmulator,doc,getDoc,setDoc,deleteDoc,runTransaction,serverTimestamp,collection,query,where,orderBy,limit,getDocs,getCount} from 'firebase/firestore/lite';
const cfg=window.FIREBASE_CONFIG;
if(cfg&&cfg.apiKey){
const app=initializeApp(cfg),auth=getAuth(app),db=getFirestore(app);
if(window.FIREBASE_EMULATOR){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(db,'127.0.0.1',8080)}
const ref=uid=>doc(db,'users',uid),race=uid=>doc(db,'race',uid),who=u=>u&&{uid:u.uid,name:u.displayName||'',email:u.email||'',google:u.providerData.some(p=>p.providerId==='google.com')};
window.ACCOUNT={
 on:f=>onAuthStateChanged(auth,u=>f(who(u))),
 up:async(name,email,pw)=>{const c=await createUserWithEmailAndPassword(auth,email,pw);if(name)await updateProfile(c.user,{displayName:name});return who(c.user)},
 in:(email,pw)=>signInWithEmailAndPassword(auth,email,pw),
 google:()=>signInWithPopup(auth,new GoogleAuthProvider()),
 reset:email=>sendPasswordResetEmail(auth,email),
 out:()=>signOut(auth),
 // Removes the saved progress first, while the account may still write to it, then the account itself.
 remove:async pw=>{const u=auth.currentUser;if(who(u).google&&!pw)await reauthenticateWithPopup(u,new GoogleAuthProvider());else await reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,pw));await deleteDoc(race(u.uid)).catch(e=>{if(e.code!=='permission-denied')throw e});await deleteDoc(ref(u.uid));await deleteUser(u)},
 // Competition: one record per learner who joined, readable by signed-in learners. n name, r week*100000+points, t all points, d finished lessons as 0 and 1
 race:{put:(uid,d)=>setDoc(race(uid),{...d,at:serverTimestamp()}),leave:uid=>deleteDoc(race(uid)),
  top:async(f,lo,hi,n=50)=>(await getDocs(query(collection(db,'race'),where(f,'>=',lo),where(f,'<',hi),orderBy(f,'desc'),limit(n)))).docs.map(x=>({id:x.id,...x.data()})),
  above:async(f,v,hi)=>(await getCount(query(collection(db,'race'),where(f,'>',v),where(f,'<',hi)))).data().count},
 load:async uid=>{const s=await getDoc(ref(uid));return s.exists()?{rev:s.data().rev,data:JSON.parse(s.data().json)}:{rev:0,data:null}},
 // If another device saved since rev, mix() merges its data with ours before writing.
 save:(uid,rev,data,mix)=>runTransaction(db,async t=>{const s=await t.get(ref(uid)),now=s.exists()?s.data().rev:0;let out=data,merged=false;if(now!==rev){out=mix(JSON.parse(s.data()?.json||'{}'));merged=true}t.set(ref(uid),{rev:now+1,json:JSON.stringify(out),at:serverTimestamp()});return{rev:now+1,data:out,merged}})
};
}
