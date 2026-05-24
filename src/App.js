import { useState, useRef } from "react";

// ── All video IDs verified from live YouTube search results ──
const VIDEOS = {
  kannada: [
    { id: "CiTsAS4bUmM", title: "ಆನೆ ನೋಡು ಆನೆ | Aane Nodu Aane | Infobells Kannada", channel: "Infobells Kannada", emoji: "🐘" },
    { id: "fsfl25JQRdo", title: "ನನ್ನ ಪ್ರೀತಿಯ ಹಸು | My Favourite Cow | Infobells Kannada", channel: "Infobells Kannada", emoji: "🐄" },
    { id: "FUHy2rzxXaU", title: "ಬೇಡ ಬೇಡ ಮಗು ಅಳಬೇಡ | Cry Baby | Infobells Kannada", channel: "Infobells Kannada", emoji: "🌸" },
    { id: "OxRglfMFB14", title: "ಗಾಡಿ ಒಳ್ಳೆಯ ಗಾಡಿಗಳು | Vehicles Song | Infobells Kannada", channel: "Infobells Kannada", emoji: "🚗" },
    { id: "20DEifxV5Fg", title: "ಚಿಟ್ಟಿಗೆ ಕತ್ತಲೆ ಭಯ | Fear of Dark | Infobells Kannada", channel: "Infobells Kannada", emoji: "🌙" },
    { id: "0tPxRrJlR_I", title: "ಕರಡಿ ಮತ್ತು ಕುದುರೆ ಹಾಡು | Bear & Horse | Infobells Kannada", channel: "Infobells Kannada", emoji: "🐻" },
  ],
  english: [
    { id: "JmtM8pyUzdA", title: "Twinkle Twinkle Little Star | ChuChu TV Nursery Rhymes", channel: "ChuChu TV", emoji: "⭐" },
    { id: "GzrjwOQpAl0", title: "The Wheels On The Bus | Super Simple Songs", channel: "Super Simple Songs", emoji: "🚌" },
    { id: "NBuA6YIQHCs", title: "Rain Rain Go Away & More | ChuChu TV Nursery Rhymes", channel: "ChuChu TV", emoji: "🌧️" },
    { id: "VXokId-v7oU", title: "Head Shoulders Knees & Toes + More | ChuChu TV Classics", channel: "ChuChu TV", emoji: "🙆" },
    { id: "3kDsNuPpK_g", title: "Wheels On The Bus + 21 More | Super Simple Songs", channel: "Super Simple Songs", emoji: "🎶" },
    { id: "cWeKiwCgN5o", title: "Boo Boo Song, ABC Song & More | ChuChu TV Top 10", channel: "ChuChu TV", emoji: "🎵" },
  ],
  shloka: [
    { id: "-CXUtK5Cizg", title: "Vakratunda Mahakaya | Ganesha Shloka for Kids | Easy Learning", channel: "Kids Learning Corner", emoji: "🐘" },
    { id: "Xf3AlbCcBig", title: "Vakratunda Mahakaya in Kannada & English | Daily Shlokas", channel: "Daily Shlokas", emoji: "🪔" },
    { id: "TtSFBs1PGTA", title: "Saraswati Vandana | Maa Saraswati Mantra for Kids", channel: "Bhakti Channel", emoji: "📚" },
    { id: "VfO48I8xZVo", title: "Shlokas for Kids | Saraswati Vandana | Devotional Song", channel: "Kids Bhakti", emoji: "🌸" },
    { id: "Zzzj1_vxRLw", title: "Guru Brahma Guru Vishnu | Value Education | Sanskrit for Kids", channel: "Sanskrit for Kids", emoji: "🙏" },
    { id: "Y8nhaDclTQw", title: "Guru Mantra for Kids | Guru Brahma Guru Vishnu with Lyrics", channel: "Bhakti Songs", emoji: "🌟" },
  ],
};

const CAT = {
  kannada: { label: "Kannada Rhymes", emoji: "🌸", color: "#FF6B6B", grad: "linear-gradient(135deg,#FF6B6B,#FF85A1)" },
  english:  { label: "English Rhymes", emoji: "🐣", color: "#4ECDC4", grad: "linear-gradient(135deg,#4ECDC4,#2AAA9E)" },
  shloka:   { label: "Shlokas",        emoji: "🪔", color: "#C084FC", grad: "linear-gradient(135deg,#C084FC,#9B5DE5)" },
};

function getTodaysVideos(cat) {
  const all = VIDEOS[cat];
  const day = new Date().getDay();
  const start = (day * 2) % all.length;
  return [...all.slice(start), ...all.slice(0, start)];
}

function speak(text, rate = 0.88, pitch = 1.2) {
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = rate; u.pitch = pitch; u.volume = 1;
  window.speechSynthesis.speak(u);
}

export default function App() {
  const [cat, setCat] = useState("kannada");
  const [videos, setVideos] = useState(getTodaysVideos("kannada"));
  const [selected, setSelected] = useState(null);
  const [stars, setStars] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [celMsg, setCelMsg] = useState("");
  const iframeRef = useRef(null);

  const meta = CAT[cat];
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", month: "short", day: "numeric" });

  function switchCat(c) { setCat(c); setVideos(getTodaysVideos(c)); setSelected(null); }

  function pickVideo(v) {
    setSelected(v);
    setTimeout(() => speak("Now let's watch. Listen carefully and then repeat!"), 600);
  }

  function markDone() {
    setStars(s => s + 1);
    const msgs = [
      "You watched and repeated! Amazing superstar!",
      "Brilliant! You are so smart and talented!",
      "Wonderful! Ammu is the best learner!",
      "Yay! Keep going, you can do it!",
    ];
    setCelMsg(msgs[Math.floor(Math.random() * msgs.length)]);
    setCelebrate(true);
    speak("Wonderful! You did a great job! You are a superstar!", 0.9, 1.3);
  }

  function repeatHint() {
    speak("Great job! Now you say it! Repeat the words from the song. You can do it!", 0.85, 1.25);
  }

  const embedUrl = selected
    ? `https://www.youtube-nocookie.com/embed/${selected.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    : null;

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(175deg,#87CEEB 0%,#B5E8FF 35%,#D4F5FF 55%,#C8F5B0 75%,#6DBF5E 100%)", fontFamily:"'Baloo 2',cursive", overflowX:"hidden", position:"relative" }}>

      {["🌸","🦋","⭐","🌟","☁️","🌈"].map((e,i)=>(
        <div key={i} style={{ position:"fixed", fontSize:"1.6rem", pointerEvents:"none", zIndex:0, top:`${10+i*13}%`, left:i%2===0?"3%":"94%", animation:`floatY ${3+i}s ease-in-out infinite`, animationDelay:`${i*0.7}s`, opacity:0.7 }}>{e}</div>
      ))}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;700;800&family=Nunito:wght@600;700;800&display=swap');
        @keyframes floatY{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-16px) rotate(8deg)}}
        @keyframes popIn{0%{transform:scale(.4);opacity:0}100%{transform:scale(1);opacity:1}}
        @keyframes starPop{0%{transform:scale(0)}60%{transform:scale(1.4)}100%{transform:scale(1)}}
        @keyframes barSlide{0%{background-position:0%}100%{background-position:200%}}
        @keyframes jiggle{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg)}}
        .vc{cursor:pointer;transition:transform .2s,box-shadow .2s;}
        .vc:hover{transform:translateY(-5px);}
        .cpill{cursor:pointer;transition:all .22s ease;border:none;}
        .cpill:hover{transform:scale(1.05);}
        .cpill:active{transform:scale(.95);}
        .abtn{cursor:pointer;border:none;transition:all .18s ease;}
        .abtn:hover{transform:translateY(-2px);filter:brightness(1.08);}
        .abtn:active{transform:scale(.95);}
      `}</style>

      <div style={{ maxWidth:820, margin:"0 auto", padding:"16px 14px 60px", position:"relative", zIndex:10 }}>

        {/* Header */}
        <div style={{ textAlign:"center", marginBottom:16, paddingTop:10 }}>
          <div style={{ display:"inline-block", background:"rgba(255,255,255,.55)", backdropFilter:"blur(8px)", borderRadius:50, padding:"4px 18px", fontSize:".85rem", fontFamily:"Nunito,sans-serif", fontWeight:700, color:"#1E1B4B", marginBottom:8, border:"2px solid rgba(255,255,255,.7)" }}>
            🎵 Ammu's Learning Garden 🎵
          </div>
          <h1 style={{ fontSize:"clamp(1.8rem,6vw,2.8rem)", fontWeight:800, lineHeight:1.1, background:"linear-gradient(135deg,#FF6B6B,#C084FC,#4ECDC4,#FFD700)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
            Watch, Listen & Learn!
          </h1>
          <p style={{ fontFamily:"Nunito,sans-serif", fontSize:"1rem", color:"rgba(255,255,255,.95)", textShadow:"0 1px 3px rgba(0,0,0,.3)", marginTop:4 }}>
            Pick a category 👇 watch the video 🎬 then repeat out loud! 🗣️
          </p>
        </div>

        {/* Category Pills */}
        <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap", marginBottom:22 }}>
          {Object.entries(CAT).map(([key, m]) => (
            <button key={key} className="cpill" onClick={() => switchCat(key)}
              style={{ display:"flex", alignItems:"center", gap:8, padding:"13px 22px", borderRadius:60, fontFamily:"'Baloo 2',cursive", fontSize:"1.05rem", fontWeight:700, background:m.grad, color:"white", boxShadow:cat===key?`0 0 0 4px white,0 0 0 7px ${m.color},0 8px 20px ${m.color}55`:"0 4px 14px rgba(0,0,0,.15)", transform:cat===key?"scale(1.07)":"scale(1)" }}>
              <span style={{ fontSize:"1.5rem" }}>{m.emoji}</span>{m.label}
            </button>
          ))}
        </div>

        {/* Section label */}
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14, padding:"0 4px" }}>
          <span style={{ fontSize:"1.4rem" }}>{meta.emoji}</span>
          <span style={{ fontWeight:700, color:"white", textShadow:"0 1px 3px rgba(0,0,0,.3)", fontSize:"1rem" }}>Today's {meta.label}</span>
          <span style={{ background:"rgba(255,255,255,.25)", borderRadius:20, padding:"3px 10px", fontSize:".78rem", fontFamily:"Nunito,sans-serif", color:"white", border:"1px solid rgba(255,255,255,.4)" }}>{today}</span>
        </div>

        {/* Video Grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))", gap:14, marginBottom:22 }}>
          {videos.map((v) => (
            <div key={v.id} className="vc" onClick={() => pickVideo(v)}
              style={{ background:"rgba(255,255,255,.95)", borderRadius:18, overflow:"hidden", boxShadow:selected?.id===v.id?`0 0 0 4px #FFD700,0 8px 24px rgba(255,215,0,.35)`:"0 4px 16px rgba(0,0,0,.1)", border:`3px solid ${selected?.id===v.id?"#FFD700":"transparent"}` }}>
              <div style={{ position:"relative", aspectRatio:"16/9", background:"#1a1a2e", overflow:"hidden" }}>
                <img src={`https://img.youtube.com/vi/${v.id}/mqdefault.jpg`} alt={v.title}
                  style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
                  onError={e => { e.target.src=`https://img.youtube.com/vi/${v.id}/default.jpg`; }} />
                <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,.28)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <div style={{ width:48, height:48, background:"rgba(255,255,255,.92)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", paddingLeft:5, fontSize:"1.5rem" }}>▶</div>
                </div>
                <div style={{ position:"absolute", bottom:6, right:6, background:"#FF0000", color:"white", borderRadius:4, fontSize:".62rem", fontWeight:700, padding:"2px 6px", fontFamily:"Nunito,sans-serif" }}>▶ YouTube</div>
                <div style={{ position:"absolute", top:6, left:8, fontSize:"1.4rem" }}>{v.emoji}</div>
              </div>
              <div style={{ padding:"12px 14px 14px" }}>
                <div style={{ fontSize:".92rem", fontWeight:700, color:"#1E1B4B", lineHeight:1.3, display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>{v.title}</div>
                <div style={{ fontFamily:"Nunito,sans-serif", fontSize:".74rem", color:"#888", marginTop:5 }}>{v.channel}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Player */}
        <div style={{ background:"rgba(255,255,255,.95)", borderRadius:24, overflow:"hidden", boxShadow:"0 8px 32px rgba(0,0,0,.13)", marginBottom:18 }}>
          <div style={{ height:5, background:"linear-gradient(90deg,#FF6B6B,#C084FC,#4ECDC4,#FFD700,#FF6B6B)", backgroundSize:"200%", animation:"barSlide 3s linear infinite" }} />
          <div style={{ padding:"22px 20px" }}>
            {!selected ? (
              <div style={{ textAlign:"center", padding:"40px 20px", color:"#bbb", fontFamily:"Nunito,sans-serif" }}>
                <div style={{ fontSize:"3.5rem", marginBottom:10 }}>🎬</div>
                <div style={{ fontSize:"1.05rem" }}>Tap any video card above to start watching! 👆</div>
              </div>
            ) : (
              <>
                <div style={{ position:"relative", borderRadius:14, overflow:"hidden", background:"#000", marginBottom:16, boxShadow:"0 4px 20px rgba(0,0,0,.2)" }}>
                  <iframe ref={iframeRef} key={selected.id} src={embedUrl}
                    style={{ display:"block", width:"100%", aspectRatio:"16/9", border:"none" }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen title={selected.title} />
                </div>
                <div style={{ display:"flex", alignItems:"flex-start", gap:12, marginBottom:14 }}>
                  <span style={{ fontSize:"2.4rem", lineHeight:1 }}>{selected.emoji}</span>
                  <div>
                    <div style={{ fontWeight:800, color:"#1E1B4B", fontSize:"1.05rem", lineHeight:1.3 }}>{selected.title}</div>
                    <div style={{ fontFamily:"Nunito,sans-serif", fontSize:".82rem", color:"#888", marginTop:3 }}>{selected.channel} • {meta.label}</div>
                  </div>
                </div>
                <div style={{ background:"linear-gradient(135deg,#FFF9E6,#FFF3CC)", borderRadius:16, padding:"14px 18px", borderLeft:"4px solid #FFD700", marginBottom:16 }}>
                  <div style={{ fontFamily:"Nunito,sans-serif", fontSize:".78rem", fontWeight:700, color:"#D97706", textTransform:"uppercase", letterSpacing:".5px", marginBottom:6 }}>🗣️ After watching, repeat along!</div>
                  <div style={{ fontFamily:"Nunito,sans-serif", fontSize:".95rem", color:"#1E1B4B", lineHeight:1.7, fontWeight:600 }}>
                    Listen to the whole song first 🎵<br/>
                    Then press <strong>"Say it aloud!"</strong> and repeat the words 🗣️<br/>
                    When done, press <strong>"I repeated!"</strong> to earn a ⭐ star!
                  </div>
                </div>
                <div style={{ display:"flex", gap:10, flexWrap:"wrap", alignItems:"center" }}>
                  <button className="abtn" onClick={repeatHint} style={{ display:"flex", alignItems:"center", gap:7, padding:"12px 20px", borderRadius:50, fontFamily:"'Baloo 2',cursive", fontSize:".95rem", fontWeight:700, background:"linear-gradient(135deg,#FF9F43,#FF6B35)", color:"white", boxShadow:"0 4px 12px rgba(255,107,53,.35)" }}>🔁 Say it aloud!</button>
                  <button className="abtn" onClick={markDone} style={{ display:"flex", alignItems:"center", gap:7, padding:"12px 20px", borderRadius:50, fontFamily:"'Baloo 2',cursive", fontSize:".95rem", fontWeight:700, background:"linear-gradient(135deg,#4ECDC4,#2AAA9E)", color:"white", boxShadow:"0 4px 12px rgba(78,205,196,.35)" }}>🌟 I repeated! Give me a star!</button>
                  <button className="abtn" onClick={() => window.open(`https://www.youtube.com/watch?v=${selected.id}`,"_blank")} style={{ display:"flex", alignItems:"center", gap:7, padding:"12px 20px", borderRadius:50, fontFamily:"'Baloo 2',cursive", fontSize:".95rem", fontWeight:700, background:"linear-gradient(135deg,#FF0000,#CC0000)", color:"white", boxShadow:"0 4px 12px rgba(255,0,0,.3)" }}>📺 Open on YouTube</button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Stars */}
        {stars > 0 && (
          <div style={{ background:"rgba(255,255,255,.92)", borderRadius:18, padding:"14px 18px", boxShadow:"0 4px 16px rgba(0,0,0,.08)", display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
            <span style={{ fontWeight:700, color:"#1E1B4B", fontSize:".95rem" }}>⭐ Stars earned today:</span>
            <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
              {Array.from({ length: stars }).map((_,i) => (
                <span key={i} style={{ fontSize:"1.4rem", animation:"starPop .4s ease-out both", animationDelay:`${i*0.08}s` }}>⭐</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Celebration */}
      {celebrate && (
        <div onClick={() => setCelebrate(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.6)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:1000, animation:"popIn .3s ease-out" }}>
          <div onClick={e => e.stopPropagation()} style={{ background:"white", borderRadius:28, padding:"36px 40px", textAlign:"center", maxWidth:340, width:"90%", boxShadow:"0 20px 60px rgba(0,0,0,.25)", animation:"popIn .4s cubic-bezier(.34,1.56,.64,1)" }}>
            <div style={{ fontSize:"5rem", marginBottom:8, animation:"jiggle .5s ease-in-out infinite" }}>🎉</div>
            <h2 style={{ fontFamily:"'Baloo 2',cursive", fontSize:"1.9rem", color:"#1E1B4B", marginBottom:6 }}>Wonderful!</h2>
            <p style={{ fontFamily:"Nunito,sans-serif", color:"#666", fontSize:"1rem", lineHeight:1.5 }}>{celMsg}</p>
            <div style={{ fontSize:"2rem", margin:"12px 0" }}>🌟🌟🌟</div>
            <button className="abtn" onClick={() => { setCelebrate(false); setSelected(null); }} style={{ width:"100%", padding:"13px 0", borderRadius:50, fontFamily:"'Baloo 2',cursive", fontSize:"1rem", fontWeight:700, background:"linear-gradient(135deg,#4ECDC4,#2AAA9E)", color:"white" }}>🎵 Watch Another!</button>
          </div>
        </div>
      )}
    </div>
  );
}
