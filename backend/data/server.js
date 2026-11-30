import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname=path.dirname(fileURLToPath(import.meta.url));
const DB_PATH=path.join(__dirname,"data","db.json");
const app=express();
const PORT=process.env.PORT||5000;
app.use(cors({origin:process.env.CLIENT_ORIGIN||"http://localhost:5173"}));
app.use(express.json());

function readDB(){
  if(!fs.existsSync(DB_PATH)) return {profiles:[],swipes:[],matches:[]};
  return JSON.parse(fs.readFileSync(DB_PATH,"utf8"));
}
function writeDB(db){fs.writeFileSync(DB_PATH,JSON.stringify(db,null,2));}
function publicProfile(profile){const {id,name,age,college,city,bio,interests,image,distance,verified}=profile;return {id,name,age,college,city,bio,interests,image,distance,verified};}

app.get("/api/health",(_req,res)=>res.json({status:"ok",service:"Coy Discover API"}));

// Feed excludes profiles the current demo user has already swiped on.
app.get("/api/feed",(req,res)=>{
  const db=readDB();
  const userId=String(req.query.userId||"demo-user");
  const swiped=new Set(db.swipes.filter(s=>s.userId===userId).map(s=>s.profileId));
  const feed=db.profiles.filter(p=>!swiped.has(p.id));
  res.json({profiles:feed.map(publicProfile),remaining:feed.length});
});

// A like becomes a demo mutual match when the profile has liked the demo user.
// Set profile.likedYou=true in db.json to test mutual matches.
app.post("/api/swipe",(req,res)=>{
  const {profileId,direction}=req.body||{};
  const userId=String(req.body?.userId||"demo-user");
  if(!profileId||!["like","pass"].includes(direction)) return res.status(400).json({error:"profileId and direction (like/pass) are required."});
  const db=readDB();
  const profile=db.profiles.find(p=>p.id===profileId);
  if(!profile) return res.status(404).json({error:"Profile not found."});
  if(db.swipes.some(s=>s.userId===userId&&s.profileId===profileId)) return res.status(409).json({error:"You have already swiped on this profile."});
  db.swipes.push({userId,profileId,direction,createdAt:new Date().toISOString()});
  let match=null;
  if(direction==="like"&&profile.likedYou){
    match={id:`match-${Date.now()}`,userId,profileId,createdAt:new Date().toISOString()};
    db.matches.push(match);
  }
  writeDB(db);
  res.status(201).json({success:true,direction,matched:Boolean(match),match:match?{...match,profile:publicProfile(profile)}:null});
});

app.get("/api/matches",(req,res)=>{
  const userId=String(req.query.userId||"demo-user");
  const db=readDB();
  const matches=db.matches.filter(m=>m.userId===userId).map(m=>({...m,profile:publicProfile(db.profiles.find(p=>p.id===m.profileId)||{})}));
  res.json({matches});
});

app.listen(PORT,()=>console.log(`Coy API running at http://localhost:${PORT}`));
