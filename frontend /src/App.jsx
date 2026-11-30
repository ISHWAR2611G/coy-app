import {useEffect,useState} from "react";
import {Heart,House,Compass,MessageCircle,UserRound,SlidersHorizontal,MapPin,Check, X, Sparkles, ArrowLeft, RotateCw} from "lucide-react";

const API=import.meta.env.VITE_API_URL||"http://localhost:5000/api";
const USER_ID="demo-user";
const fallback=[];
export default function App(){
  const [tab,setTab]=useState("discover");
  const [feed,setFeed]=useState(fallback);
  const [matches,setMatches]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const [toast,setToast]=useState("");
  const [busy,setBusy]=useState(false);
  const [matchPopup,setMatchPopup]=useState(null);
  const current=feed[0];

  async function loadFeed(){
    setLoading(true);setError("");
    try{const r=await fetch(`${API}/feed?userId=${USER_ID}`);if(!r.ok)throw new Error("Could not load profiles");const d=await r.json();setFeed(d.profiles||[])}
    catch(e){setError("Can't connect to Coy API. Start the backend on port 5000.");setFeed([])}
    finally{setLoading(false)}
  }
  async function loadMatches(){
    try{const r=await fetch(`${API}/matches?userId=${USER_ID}`);const d=await r.json();setMatches(d.matches||[])}catch{setMatches([])}
  }
  useEffect(()=>{loadFeed();loadMatches()},[]);
  function notify(message){setToast(message);setTimeout(()=>setToast(""),2400)}
  async function swipe(direction){
    if(!current||busy)return;setBusy(true);
    try{
      const r=await fetch(`${API}/swipe`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:USER_ID,profileId:current.id,direction})});
      const d=await r.json();if(!r.ok)throw new Error(d.error||"Swipe failed");
      setFeed(old=>old.slice(1));
      if(d.matched){setMatchPopup(d.match);loadMatches()}else if(direction==="like")notify("Like sent. Fingers crossed! ♡");
    }catch(e){notify(e.message)}finally{setBusy(false)}
  }
  return <div className="app">
    <aside className="sidebar">
      <a className="logo" href="#"><span>c</span> coy</a>
      <div className="side-profile"><div className="my-avatar">IG</div><div><b>Ishwar</b><small>Finding good connections</small></div><i/></div>
      <nav><button className={tab==="home"?"selected":""} onClick={()=>setTab("home")}><House/>Home</button><button className={tab==="discover"?"selected":""} onClick={()=>setTab("discover")}><Compass/>Discover</button><button className={tab==="matches"?"selected":""} onClick={()=>{setTab("matches");loadMatches()}}><Heart/>Matches <span className="nav-count">{matches.length}</span></button></nav>
      <div className="sidebar-bottom"><div className="safe-card"><Sparkles/><b>Good vibes only</b><p>Your likes stay private. A match happens only when interest is mutual.</p></div><small>© 2026 Coy · Made with ♡</small></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><div className="kicker">YOUR WORLD, A LITTLE CLOSER</div><h1>{tab==="discover"?"Discover people":tab==="matches"?"Your connections":"Welcome to Coy"}</h1></div><button className="filter-btn" onClick={()=>notify("Filters are coming soon.")}><SlidersHorizontal/> <span>Filters</span></button></header>
      {tab==="discover"&&<section className="discover-layout">
        <div className="intro"><div><span className="tag"><Sparkles size={12}/> MADE FOR MEANINGFUL CONNECTIONS</span><h2>Maybe your next<br/><em>hello</em> is right here.</h2><p>Discover people around your campus. Like someone quietly — if they like you back, it’s a match.</p></div><div className="intro-art"><div className="art-heart">♥</div><div className="art-star">✦</div><div className="art-circle">♡</div></div></div>
        {loading?<div className="empty"><div className="loader"/>Finding your people…</div>:error?<div className="empty"><div className="empty-icon">♡</div><h3>Let's get you connected</h3><p>{error}</p><button className="primary-btn" onClick={loadFeed}><RotateCw size={16}/> Retry</button></div>:current?
        <div className="discover-body"><div className="profile-card">
          <div className="photo-wrap"><img src={current.image} alt={current.name}/><div className="photo-gradient"/><div className="photo-top"><span className="distance"><MapPin size={12}/>{current.distance}</span><span className="photo-index">{30-feed.length+1} / 30</span></div><div className="person-info"><div className="name-line"><h3>{current.name}, {current.age}</h3>{current.verified&&<span className="verified"><Check size={12}/></span>}</div><p><MapPin size={13}/>{current.college} · {current.city}</p></div></div>
          <div className="profile-details"><p>{current.bio}</p><div className="interests">{current.interests?.map(x=><span key={x}>{x}</span>)}</div></div>
          <div className="swipe-actions"><button className="pass-btn" disabled={busy} onClick={()=>swipe("pass")}><X/></button><span>NO PRESSURE</span><button className="like-btn" disabled={busy} onClick={()=>swipe("like")}><Heart fill="currentColor"/></button></div>
        </div><div className="side-message"><div className="message-icon"><Heart/></div><h3>Keep it genuine.</h3><p>Profiles are just a first hello. Take your time, be kind, and let a mutual connection happen naturally.</p><div className="privacy-line"><span>♧</span> Your likes are always private</div></div></div>
        :<div className="empty"><div className="empty-icon">✦</div><h3>You’re all caught up!</h3><p>You've seen everyone in your discover feed. Check back later for new faces.</p><button className="primary-btn" onClick={loadFeed}><RotateCw size={16}/> Refresh feed</button></div>}
      </section>}
      {tab==="home"&&<section className="home-view"><div className="welcome-card"><span className="tag">A LITTLE COURAGE GOES A LONG WAY</span><h2>Good things start<br/><em>with a hello.</em></h2><p>Explore your community and discover people you might like to know.</p><button className="primary-btn" onClick={()=>setTab("discover")}>Explore people <Compass size={16}/></button></div><div className="home-stats"><div><Heart/><b>{matches.length}</b><small>Mutual matches</small></div><div><Compass/><b>{feed.length}</b><small>People to discover</small></div></div><div className="privacy-banner">♧ <span><b>Your privacy matters</b><small>Only mutual likes become matches. Your one-sided likes are never shown.</small></span></div></section>}
      {tab==="matches"&&<section className="matches-view"><div className="matches-heading"><div><span className="kicker">THE FEELING IS MUTUAL</span><h2>Your matches <span>{matches.length}</span></h2><p>When you both like each other, something lovely begins.</p></div><div className="match-illustration">♡</div></div>{matches.length?<div className="match-grid">{matches.map(m=><article className="match-card" key={m.id}><img src={m.profile.image} alt={m.profile.name}/><div><b>{m.profile.name}, {m.profile.age}</b><small>{m.profile.college}</small></div><Heart fill="#e77f9a" color="#e77f9a"/></article>)}</div>:<div className="empty match-empty"><div className="empty-icon"><Heart/></div><h3>Your story is still unfolding</h3><p>No mutual matches yet. Keep discovering — the right connection takes time.</p><button className="primary-btn" onClick={()=>setTab("discover")}>Discover people <Compass size={16}/></button></div>}</section>}
      <footer className="footer">Coy is a place for mutual feelings. <span>♡</span></footer>
    </main>
    <nav className="mobile-nav"><button className={tab==="home"?"selected":""} onClick={()=>setTab("home")}><House/><small>Home</small></button><button className={tab==="discover"?"selected":""} onClick={()=>setTab("discover")}><Compass/><small>Discover</small></button><button className={tab==="matches"?"selected":""} onClick={()=>{setTab("matches");loadMatches()}}><Heart/><small>Matches</small></button></nav>
    {toast&&<div className="toast">{toast}</div>}
    {matchPopup&&<div className="modal-shade"><div className="match-modal"><button className="modal-x" onClick={()=>setMatchPopup(null)}>×</button><div className="match-big-heart">♡</div><span className="kicker">IT'S MUTUAL!</span><h2>You have a match!</h2><p>You and {matchPopup.profile.name} liked each other.</p><button className="primary-btn" onClick={()=>{setMatchPopup(null);setTab("matches")}}>See your match</button></div></div>}
  </div>
}