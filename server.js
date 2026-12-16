import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({limit:"2mb"}));
app.use(express.static("public"));

const KEY = process.env.API_FOOTBALL_KEY;
const BASE = "https://v3.football.api-sports.io";
const cache = new Map();
const TTL = 6 * 60 * 60 * 1000;

async function api(path) {
  if (!KEY) throw new Error("Nedostaje API_FOOTBALL_KEY u .env datoteci.");
  const cached = cache.get(path);
  if (cached && Date.now() - cached.at < TTL) return cached.data;
  const response = await fetch(BASE + path, {headers:{"x-apisports-key":KEY}});
  if (!response.ok) throw new Error(`API-Football greška: ${response.status}`);
  const data = await response.json();
  if (data.errors && Object.keys(data.errors).length) throw new Error(JSON.stringify(data.errors));
  cache.set(path,{at:Date.now(),data});
  return data;
}
app.get("/api/health", async (_req,res) => res.json({ok:true,configured:Boolean(KEY),provider:"API-Football"}));
app.get("/api/leagues", async (req,res) => {
  try { const season=req.query.season||"2026"; const country=req.query.country||"";
    const q=new URLSearchParams({season}); if(country) q.set("country",country);
    const d=await api("/leagues?"+q); res.json(d.response||[]);
  } catch(e){res.status(500).json({error:e.message});}
});
app.get("/api/teams", async (req,res) => {
  try { const {league,season="2026"}=req.query; if(!league) return res.status(400).json({error:"league je obavezan"});
    const d=await api(`/teams?league=${encodeURIComponent(league)}&season=${encodeURIComponent(season)}`);
    res.json((d.response||[]).map(x=>({id:x.team.id,name:x.team.name,country:x.team.country,venue:x.venue?.name||"",venueCity:x.venue?.city||""})));
  } catch(e){res.status(500).json({error:e.message});}
});
app.get("/api/squad/:team", async (req,res) => {
  try { const d=await api(`/players/squads?team=${encodeURIComponent(req.params.team)}`);
    const row=(d.response||[])[0]; res.json((row?.players||[]).map(p=>({id:p.id,name:p.name,age:p.age,number:p.number,position:p.position,photo:p.photo,active:true,team:row?.team?.name||""})));
  } catch(e){res.status(500).json({error:e.message});}
});
app.get("/api/coach/:team", async (req,res) => {
  try { const d=await api(`/coachs?team=${encodeURIComponent(req.params.team)}`);
    res.json((d.response||[]).map(x=>({id:x.id,name:x.name,team:x.team?.name||"",career:x.career||[]})));
  } catch(e){res.status(500).json({error:e.message});}
});
app.get("/api/venue", async (req,res) => {
  try { const search=req.query.search; if(!search) return res.status(400).json({error:"Unesi naziv stadiona"});
    const d=await api(`/venues?search=${encodeURIComponent(search)}`);
    res.json((d.response||[]).map(v=>({id:v.id,name:v.name,city:v.city,country:v.country,capacity:v.capacity})));
  } catch(e){res.status(500).json({error:e.message});}
});
app.get("/api/player-search", async (req,res) => {
  try { const search=req.query.search; if(!search||search.length<4) return res.status(400).json({error:"Unesi najmanje 4 slova"});
    const d=await api(`/players/profiles?search=${encodeURIComponent(search)}`);
    res.json((d.response||[]).map(x=>({id:x.player.id,name:x.player.name,firstname:x.player.firstname,lastname:x.player.lastname,photo:x.player.photo})));
  } catch(e){res.status(500).json({error:e.message});}
});
app.listen(process.env.PORT||3000,()=>console.log(`Football Cities radi na http://localhost:${process.env.PORT||3000}`));
