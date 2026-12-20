import React, { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, StyleSheet, Dimensions, ActivityIndicator, RefreshControl } from "react-native";
import axios from "axios";

const API_BASE_URL = (process.env.EXPO_PUBLIC_API_URL || "https://algomatee.onrender.com").replace(/\/+$/, "");
const W = Dimensions.get("window").width;
const BLUE = "#60A5FA", PURPLE = "#A855F7";
const NAV = [["⌂","Home"],["‹›","Practice"],["♙","Contests"],["▣","Store"],["♧","Mentor"],["✧","Resume AI"]];
type Contest = { _id?:string; id?:string; title?:string; description?:string; startTime?:string; endTime?:string; durationMinutes?:number; isWeekly?:boolean };
type Winner = { rank:number; userName?:string; score?:number; problemsSolved?:number; totalProblems?:number; timeMinutes?:number };
type WinnerContest = { id?:string; title?:string; endTime?:string; winners?:Winner[] };
export default function App() {
 const [contests,setContests]=useState<Contest[]>([]);
 const [winners,setWinners]=useState<WinnerContest[]>([]);
 const [mentorCount,setMentorCount]=useState<number|null>(null);
 const [courseCount,setCourseCount]=useState<number|null>(null);
 const [loading,setLoading]=useState(true);
 const [refreshing,setRefreshing]=useState(false);
 const [error,setError]=useState("");
 const load=async()=>{
  setError("");
  try {
   const [contestRes,winnerRes,mentorRes,courseRes]=await Promise.all([
    axios.get(`${API_BASE_URL}/contest/all`,{timeout:45000}),
    axios.get(`${API_BASE_URL}/contest/winners`,{params:{limit:1},timeout:45000}),
    axios.get(`${API_BASE_URL}/user/getAllMentors`,{params:{Page:1,Limit:1},timeout:45000}),
    axios.get(`${API_BASE_URL}/user/getAllCourses`,{timeout:45000})
   ]);
   if(contestRes.data?.status===200 && Array.isArray(contestRes.data.data)) setContests(contestRes.data.data);
   if(winnerRes.data?.status===200 && Array.isArray(winnerRes.data.data)) setWinners(winnerRes.data.data);
   if(typeof mentorRes.data?.total==="number") setMentorCount(mentorRes.data.total);
   else if(Array.isArray(mentorRes.data?.data)) setMentorCount(mentorRes.data.data.length);
   if(Array.isArray(courseRes.data?.data)) setCourseCount(courseRes.data.data.length);
   else if(courseRes.data?.status===400) setCourseCount(0);
  } catch(e:any) {
   setError(e?.response?.data?.message || e?.message || "Could not connect to AlgoMate backend.");
  } finally {setLoading(false);setRefreshing(false);}
 };
 useEffect(()=>{load();},[]);
 const activeContests=contests.filter(c=>c.endTime && new Date(c.endTime).getTime()>Date.now()).slice(0,3);
 const fmtDate=(v?:string)=>v?new Date(v).toLocaleDateString():"Date not announced";
 const fmtTime=(m?:number)=>{if(m==null)return "—";const total=Math.round(m*60);const h=Math.floor(total/3600),mm=Math.floor((total%3600)/60),ss=total%60;return h?`${h}h ${mm}m`:mm?`${mm}m ${ss}s`:`${ss}s`;};
 return <SafeAreaView style={s.safe}><StatusBar style="light"/>
  <View style={s.header}>
   <View style={s.brandWrap}><View style={s.logo}><Text style={s.logoTxt}>⌘</Text></View><Text style={s.brand}>Algo<Text style={s.brandMate}>Mate</Text></Text></View>
   <TouchableOpacity style={s.menuBtn} onPress={load}><Text style={s.menuTxt}>↻</Text></TouchableOpacity>
  </View>
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={()=>{setRefreshing(true);load();}} tintColor={BLUE}/>}>
   <View style={s.hero}>
    <View style={s.grid}/>
    {Array.from({length:32},(_,i)=><View key={i} style={[s.star,{left:W*((i*37%97)/100),top:330*((i*29%91)/100),opacity:.25+(i%3)*.15}]}/>)}
    <Text style={s.headline}>Code. Build.{"\n"}Conquer.</Text>
    <Text style={s.subtitle}>Welcome to <Text style={s.boldBlue}>AlgoMate</Text>, your hub for mastering technical skills! Explore <Text style={s.blueText}>DSA, full-stack development,</Text> and <Text style={s.blueText}>technical interview prep</Text> with engaging content and expert guidance.</Text>
   </View>
   {error?<View style={s.errorBox}><Text style={s.errorTitle}>Backend connection issue</Text><Text style={s.errorText}>{error}</Text><Text style={s.errorText}>API: {API_BASE_URL}</Text><TouchableOpacity onPress={load} style={s.retry}><Text style={s.retryText}>Retry</Text></TouchableOpacity></View>:null}
   {loading?<View style={s.loading}><ActivityIndicator color={BLUE}/><Text style={s.muted}>Loading live AlgoMate data…</Text></View>:null}
   {activeContests.length>0?<View style={s.contestPanel}><View style={s.liveRow}><View style={s.liveDot}/><Text style={s.liveBadge}>LIVE / UPCOMING CONTESTS</Text></View>{activeContests.map((c,i)=><View key={c._id||c.id||c.title||i} style={s.contestItem}><Text style={s.contestTitle}>{c.title||"AlgoMate Coding Contest"}</Text><Text style={s.contestDesc}>{c.description||"Compete, solve coding challenges, and track your performance."}</Text><View style={s.chips}><Text style={s.chipBlue}>{c.durationMinutes||"—"} min</Text><Text style={s.chipAmber}>Ends {fmtDate(c.endTime)}</Text></View></View>)}</View>:!loading&&!error?<View style={s.emptyPanel}><Text style={s.panelTitle}>Weekly Coding Contest</Text><Text style={s.muted}>No active contests are currently listed.</Text></View>:null}
   {winners.map((contest,ci)=><View key={contest.id||ci} style={s.winnerGradient}><View style={s.winnerInner}><View style={s.badge}><Text style={s.badgeText}>🏆  CONTEST RESULTS</Text></View><Text style={s.winnerTitle}>{contest.title||"AlgoMate Contest"} - Winners</Text><Text style={s.winnerSub}>Ended {fmtDate(contest.endTime)} · Congratulations to our top performers!</Text>
    <View style={s.podium}>{[2,1,3].map(rank=>{const w=contest.winners?.find(x=>x.rank===rank);if(!w)return null;return <View key={rank} style={[s.podiumCard,rank===1?s.firstCard:rank===2?s.secondCard:s.thirdCard]}><Text style={s.medal}>{rank===1?"🥇":rank===2?"🥈":"🥉"}</Text><Text style={s.winnerName}>{w.userName||"Coder"}</Text><Text style={s.rankText}>{rank===1?"1st":rank===2?"2nd":"3rd"} place</Text><Text style={s.scoreText}>{w.score??0} pts</Text><Text style={s.scoreSub}>{w.problemsSolved??0}/{w.totalProblems??0} solved</Text><Text style={s.scoreSub}>{fmtTime(w.timeMinutes)}</Text></View>})}</View>
   </View></View>)}
   <View style={s.section}><Text style={s.sectionTitle}>What you can do on AlgoMate</Text>
    {[
     ["⌨","Learn & Practice","Master DSA, Web Dev, CP, and Core CS subjects with free articles, coding sheets, and assessments.",BLUE],
     ["✓","Mentor Support","Get expert mentorship via chat and doubt-solving sessions to clarify concepts.","#4ADE80"],
     ["♙","Job Assistance","Access trending job postings, prepare with assessments, and boost your hiring chances.",PURPLE],
     ["⌘","Live Coding & Assessments","Join live coding contests, solve real-world coding problems, and take assessments to track your progress.","#FACC15"],
     ["↗","Job & Internship Portal","Explore trending tech jobs & internships, connect with recruiters, and land your dream job with AlgoMate.","#F87171"]
    ].map(([ic,title,desc,color])=><View key={title} style={s.feature}><Text style={[s.featureIcon,{color}]}>{ic}</Text><View style={{flex:1}}><Text style={s.featureTitle}>{title}</Text><Text style={s.featureDesc}>{desc}</Text></View></View>)}
   </View>
   <View style={s.counts}><View style={s.countCard}><Text style={s.countNum}>{courseCount===null?"—":courseCount}</Text><Text style={s.countLabel}>Courses from API</Text></View><View style={s.countCard}><Text style={s.countNum}>{mentorCount===null?"—":mentorCount}</Text><Text style={s.countLabel}>Mentors from API</Text></View><View style={s.countCard}><Text style={s.countNum}>{contests.length}</Text><Text style={s.countLabel}>Contests from API</Text></View></View>
  </ScrollView>
  <View style={s.bottomNav}>{NAV.slice(0,5).map(([ic,label])=><TouchableOpacity key={label} style={s.navItem}><Text style={s.navIcon}>{ic}</Text><Text style={s.navLabel}>{label}</Text>{label==="Contests"&&<View style={s.dot}/>}</TouchableOpacity>)}</View>
 </SafeAreaView>
}
const s=StyleSheet.create({
 safe:{flex:1,backgroundColor:"#0B1220"},header:{height:64,backgroundColor:"#151827",borderBottomWidth:1,borderBottomColor:"#374151",paddingHorizontal:16,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},brandWrap:{flexDirection:"row",alignItems:"center"},logo:{width:42,height:42,borderRadius:22,borderWidth:2,borderColor:"#9CA3AF",backgroundColor:"#202335",alignItems:"center",justifyContent:"center",marginRight:9},logoTxt:{color:PURPLE,fontSize:22,fontWeight:"900"},brand:{fontSize:24,fontWeight:"900",color:BLUE},brandMate:{color:"#A78BFA"},menuBtn:{backgroundColor:"#202638",paddingHorizontal:12,paddingVertical:7,borderRadius:8},menuTxt:{fontSize:20,color:"#E5E7EB"},
 scroll:{paddingBottom:24},hero:{minHeight:360,justifyContent:"center",alignItems:"center",paddingHorizontal:24,paddingTop:35,paddingBottom:45,overflow:"hidden"},grid:{position:"absolute",left:0,right:0,top:60,height:260,opacity:.24,backgroundColor:"transparent",borderColor:"#1E3A8A",borderWidth:1},star:{position:"absolute",width:3,height:3,borderRadius:2,backgroundColor:"#64748B"},headline:{textAlign:"center",fontSize:W<380?39:44,fontWeight:"900",lineHeight:W<380?47:53,letterSpacing:-1,color:"#8B78F7",textShadowColor:"#2563EB",textShadowRadius:8},subtitle:{textAlign:"center",fontSize:15,lineHeight:24,color:"#D1D5DB",marginTop:22,maxWidth:560},boldBlue:{color:BLUE,fontWeight:"800"},blueText:{color:"#93C5FD",fontWeight:"600"},
 contestPanel:{marginHorizontal:16,marginTop:8,borderRadius:22,padding:18,backgroundColor:"#111827",borderWidth:1,borderColor:"#374151"},liveRow:{flexDirection:"row",alignItems:"center",gap:9,marginBottom:14},liveDot:{width:8,height:8,borderRadius:4,backgroundColor:"#10B981"},liveBadge:{color:"#34D399",fontSize:10,fontWeight:"900",letterSpacing:1},contestItem:{borderTopWidth:1,borderTopColor:"#374151",paddingVertical:14},contestTitle:{fontSize:19,fontWeight:"900",color:"#F9FAFB"},contestDesc:{color:"#D1D5DB",fontSize:12,lineHeight:19,marginTop:5},chips:{flexDirection:"row",gap:8,marginTop:9},chipBlue:{color:"#93C5FD",backgroundColor:"#172554",padding:6,borderRadius:8,fontSize:10,fontWeight:"700"},chipAmber:{color:"#FCD34D",backgroundColor:"#451A03",padding:6,borderRadius:8,fontSize:10,fontWeight:"700"},emptyPanel:{marginHorizontal:16,marginTop:8,backgroundColor:"#111827",padding:18,borderRadius:18,borderWidth:1,borderColor:"#374151"},panelTitle:{fontSize:18,color:"#fff",fontWeight:"900"},muted:{color:"#9CA3AF",fontSize:12,marginTop:6},loading:{alignItems:"center",padding:18,gap:8},errorBox:{marginHorizontal:16,padding:14,backgroundColor:"#2A1218",borderColor:"#7F1D1D",borderWidth:1,borderRadius:12},errorTitle:{color:"#FCA5A5",fontWeight:"900"},errorText:{color:"#FECACA",fontSize:12,marginTop:5},retry:{alignSelf:"flex-start",marginTop:10,backgroundColor:"#7F1D1D",paddingVertical:7,paddingHorizontal:12,borderRadius:8},retryText:{color:"#fff",fontWeight:"800"},
 winnerGradient:{marginHorizontal:16,marginTop:16,borderRadius:22,borderWidth:2.5,borderColor:"#F59E0B",backgroundColor:"#100D12",padding:4},winnerInner:{padding:15,alignItems:"center"},badge:{backgroundColor:"#351B0C",borderColor:"#854D0E",borderWidth:1,borderRadius:18,paddingHorizontal:13,paddingVertical:6},badgeText:{color:"#FCD34D",fontSize:11,fontWeight:"900",letterSpacing:.4},winnerTitle:{fontSize:W<390?19:22,fontWeight:"900",color:"#F9FAFB",textAlign:"center",marginTop:15,lineHeight:28},winnerSub:{color:"#9CA3AF",fontSize:11,textAlign:"center",marginTop:5},podium:{width:"100%",flexDirection:"row",gap:7,marginTop:18,alignItems:"stretch"},podiumCard:{flex:1,minWidth:0,borderRadius:12,padding:9,alignItems:"center",borderWidth:1},firstCard:{backgroundColor:"#29200B",borderColor:"#A16207"},secondCard:{backgroundColor:"#1F2937",borderColor:"#6B7280"},thirdCard:{backgroundColor:"#2A170D",borderColor:"#9A3412"},medal:{fontSize:25},winnerName:{fontSize:11,fontWeight:"900",color:"#F9FAFB",textAlign:"center",marginTop:5},rankText:{fontSize:9,color:"#9CA3AF",marginTop:3},scoreText:{fontSize:12,fontWeight:"900",color:"#34D399",marginTop:8},scoreSub:{fontSize:9,color:"#D1D5DB",marginTop:3,textAlign:"center"},
 section:{marginHorizontal:18,marginTop:28},sectionTitle:{fontSize:21,fontWeight:"900",color:"#F9FAFB",textAlign:"center",marginBottom:14},feature:{backgroundColor:"#1F2937",borderRadius:13,padding:17,marginBottom:12,flexDirection:"row",alignItems:"flex-start",gap:14,borderWidth:1,borderColor:"#374151"},featureIcon:{fontSize:26,width:34,textAlign:"center",fontWeight:"900"},featureTitle:{fontSize:16,fontWeight:"800",color:"#F9FAFB"},featureDesc:{fontSize:12,lineHeight:19,color:"#D1D5DB",marginTop:6},counts:{flexDirection:"row",gap:8,marginHorizontal:16,marginTop:14},countCard:{flex:1,backgroundColor:"#1F2937",borderRadius:12,padding:10,alignItems:"center",borderWidth:1,borderColor:"#374151"},countNum:{color:BLUE,fontSize:22,fontWeight:"900"},countLabel:{color:"#D1D5DB",fontSize:9,textAlign:"center",marginTop:4},
 bottomNav:{height:60,backgroundColor:"#151827",borderTopWidth:1,borderTopColor:"#374151",flexDirection:"row",alignItems:"center",justifyContent:"space-around"},navItem:{alignItems:"center",justifyContent:"center",flex:1},navIcon:{fontSize:19,color:"#D1D5DB"},navLabel:{fontSize:9,color:"#E5E7EB",marginTop:2},dot:{position:"absolute",top:6,right:"28%",width:5,height:5,borderRadius:3,backgroundColor:"#34D399"}
});
