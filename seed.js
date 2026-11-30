import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "db.json");

const firstNames = ["Aarav","Ananya","Vihaan","Diya","Ishita","Kabir","Meera","Reyansh","Aditi","Arjun","Kiara","Advait","Sara","Rohan","Myra","Neil","Tara","Dev","Sana","Krish","Naina","Aditya","Riya","Yash","Ira","Ayaan","Kavya","Dhruv","Mahi","Rudra"];
const interests = [["Coffee","Music","Travel"],["Movies","Books","Art"],["Cricket","Fitness","Food"],["Photography","Music","Nature"],["Dance","Fashion","Travel"]];
const bios = ["Collecting little moments and big playlists.","Always up for coffee and good conversations.","Here for sunsets, street food and stories.","Probably taking pictures of the sky.","Making memories between classes.","A little adventurous, a lot curious."];
const profiles = firstNames.map((name,i)=>({
  id:`profile-${String(i+1).padStart(3,"0")}`,
  name,
  age:20+(i%5),
  college:"Riverdale College",
  city:"Pune",
  bio:bios[i%bios.length],
  interests:interests[i%interests.length],
  image:`https://i.pravatar.cc/600?img=${(i%70)+1}`,
  distance:`${1+(i%12)} km away`,
  verified:i%3!==0
}));
const initial={profiles,swipes:[],matches:[]};
fs.writeFileSync(dbPath,JSON.stringify(initial,null,2));
console.log(`Seeded ${profiles.length} profiles into ${dbPath}`);
