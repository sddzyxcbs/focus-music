/* ============================================================
   FIREBASE INIT
   ============================================================ */
const firebaseConfig = {
  apiKey: "AIzaSyANrNKpx7otJzH7KFRjLuittd-hwL4Q8yw",
  authDomain: "focusflow-music.firebaseapp.com",
  projectId: "focusflow-music",
  storageBucket: "focusflow-music.firebasestorage.app",
  messagingSenderId: "911347921304",
  appId: "1:911347921304:web:314337e8308b2b99fb3bed"
};
firebase.initializeApp(firebaseConfig);

/* ============================================================
   PAGE NAVIGATION (SPA router — no page reloads)
   ============================================================ */
function navigateTo(page) {
  // Hide all pages
  ['home','about'].forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.style.display = 'none';
  });
  // Show target page
  const target = document.getElementById('page-' + page);
  if (target) target.style.display = '';

  // Update page title
  const titles = { home:'Home', about:'About Us' };
  document.title = (titles[page] || 'FocusFlow Music') + ' — FocusFlow Music';

  // Update nav active state
  ['home','about'].forEach(p => {
    const a = document.getElementById('nav-' + p);
    if (a) a.classList.toggle('active', p === page);
  });

  // Close mobile nav
  document.querySelector('.header-right').classList.remove('open');

  return false; // prevent default anchor behavior
}

/* ============================================================
   DATA
   ============================================================ */
const SONGS = [
  { id:1,  title:"Clinical Stasis",              artist:"FocusFlow",  duration:255,  genre:"Ambient",  cover:["#0d3b6e","#1a6fa8"], src:"https://cdn.focusflowmusic.top/01 - Clinical Stasis.mp3" },
  { id:2,  title:"Crystalline Lattice",            artist:"FocusFlow",  duration:232,  genre:"Ambient",  cover:["#1a1a2e","#3a3a8e"],src:"https://cdn.focusflowmusic.top/02 - Crystalline Lattice.mp3" },
  { id:3,  title:"Glacial Pressure again",         artist:"FocusFlow",  duration:306,  genre:"Ambient",  cover:["#2c3e50","#4a6fa5"],src:"https://cdn.focusflowmusic.top/03 - Glacial Pressure again.mp3" },
  { id:4,  title:"Glacial Pressure from faraway",  artist:"FocusFlow",  duration:374,  genre:"Ambient",  cover:["#2d4a3e","#4a8b6f"],src:"https://cdn.focusflowmusic.top/04 - Glacial Pressure from faraway.mp3" },
  { id:5,  title:"Glacial Pressure",              artist:"FocusFlow",  duration:388,  genre:"Ambient",  cover:["#3e2d1e","#6b4a3a"],src:"https://cdn.focusflowmusic.top/05 - Glacial Pressure.mp3" },
  { id:6,  title:"Glass Clinic",                  artist:"FocusFlow",  duration:310,  genre:"Ambient",  cover:["#6d4c2a","#a0714a"],src:"https://cdn.focusflowmusic.top/06 - Glass Clinic.mp3" },
  { id:7,  title:"Locked Room in the Furnace",    artist:"FocusFlow",  duration:350,  genre:"Ambient",  cover:["#6e3a1e","#c46a3a"],src:"https://cdn.focusflowmusic.top/07 - Locked Room in the Furnace.mp3" },
  { id:8,  title:"Monolith at 100m",              artist:"FocusFlow",  duration:275,  genre:"Ambient",  cover:["#1e3a2e","#3a6b4f"],src:"https://cdn.focusflowmusic.top/08 - Monolith at 100m.mp3" },
  { id:9,  title:"Monolith Below",                artist:"FocusFlow",  duration:479,  genre:"Ambient",  cover:["#1e2a3e","#3a4a6e"],src:"https://cdn.focusflowmusic.top/09 - Monolith Below.mp3" },
  { id:10, title:"Sterile Orbit",                 artist:"FocusFlow",  duration:292,  genre:"Ambient",  cover:["#0d3b6e","#2a5fa8"],src:"https://cdn.focusflowmusic.top/10 - Sterile Orbit.mp3" },
  { id:11, title:"Sterile tube",                  artist:"FocusFlow",  duration:295,  genre:"Ambient",  cover:["#1a1a3e","#3a3a8e"],src:"https://cdn.focusflowmusic.top/11 - Sterile tube.mp3" },
  { id:12, title:"Frozen Circuit Drift",          artist:"FocusFlow",  duration:479,  genre:"Ambient",  cover:["#0a2a4a","#1a5a8a"],src:"https://cdn.focusflowmusic.top/12 - Frozen Circuit Drift.mp3" },
  { id:13, title:"Monolith Phase",                artist:"FocusFlow",  duration:238,  genre:"Ambient",  cover:["#1a2a3e","#3a4a6e"],src:"https://cdn.focusflowmusic.top/13 - Monolith Phase.mp3" },
  { id:14, title:"Frozen Circuit Drift (Alt)",    artist:"FocusFlow",  duration:479,  genre:"Ambient",  cover:["#0a2a4a","#2a4a7a"],src:"https://cdn.focusflowmusic.top/14 - Frozen Circuit Drift (Alt).mp3" },
  { id:15, title:"Glacier Heartbeat",             artist:"FocusFlow",  duration:254,  genre:"Ambient",  cover:["#1a3a5a","#3a6a8a"],src:"https://cdn.focusflowmusic.top/15 - Glacier Heartbeat.mp3" },
  { id:16, title:"Glass Life-Support",             artist:"FocusFlow",  duration:479,  genre:"Ambient",  cover:["#3a1a2e","#6a3a4e"],src:"https://cdn.focusflowmusic.top/16 - Glass Life-Support.mp3" },
  { id:17, title:"Glass Lifeline",                artist:"FocusFlow",  duration:224,  genre:"Ambient",  cover:["#1a3a5a","#3a6a8a"],src:"https://cdn.focusflowmusic.top/17 - Glass Lifeline.mp3" },
  { id:18, title:"Synaptic Drift",                artist:"FocusFlow",  duration:272,  genre:"Ambient",  cover:["#1a1a4a","#3a3a7a"],src:"https://cdn.focusflowmusic.top/18 - Synaptic Drift.mp3" },
  { id:19, title:"Glass Pulse",                   artist:"FocusFlow",  duration:229,  genre:"Ambient",  cover:["#2a3a5a","#4a5a7a"],src:"https://cdn.focusflowmusic.top/19 - Glass Pulse.mp3" },
  { id:20, title:"Glass Respiration",             artist:"FocusFlow",  duration:238,  genre:"Ambient",  cover:["#1a3a4a","#3a5a6a"],src:"https://cdn.focusflowmusic.top/20 - Glass Respiration.mp3" },
  { id:21, title:"Glacial Logic",                 artist:"FocusFlow",  duration:479,  genre:"Ambient",  cover:["#1e2a4e","#3a4a7e"],src:"https://cdn.focusflowmusic.top/21 - Glacial Logic.mp3" },
  { id:22, title:"White Nitrogen",                artist:"FocusFlow",  duration:479,  genre:"Ambient",  cover:["#2a3a5a","#4a5a7a"],src:"https://cdn.focusflowmusic.top/22 - White Nitrogen.mp3" },
  { id:23, title:"Glassy Lifeline",               artist:"FocusFlow",  duration:260,  genre:"Ambient",  cover:["#3a4a5a","#5a6a7a"],src:"https://cdn.focusflowmusic.top/23 - Glassy Lifeline.mp3" },
  { id:24, title:"Life Support",                  artist:"FocusFlow",  duration:205,  genre:"Ambient",  cover:["#3a1a3e","#6a3a5e"],src:"https://cdn.focusflowmusic.top/24 - Life Support.mp3" },
  { id:25, title:"Heuristic Drift",              artist:"FocusFlow",  duration:204,  genre:"Ambient",  cover:["#2a3a4a","#4a5a6a"],src:"https://cdn.focusflowmusic.top/25 - Heuristic Drift.mp3" },
  { id:26, title:"Isentropic Process",           artist:"FocusFlow",  duration:239,  genre:"Ambient",  cover:["#1a2a3e","#3a4a5e"],src:"https://cdn.focusflowmusic.top/26 - Isentropic Process.mp3" },
  { id:27, title:"Kinetic Stasis",               artist:"FocusFlow",  duration:299,  genre:"Ambient",  cover:["#2a2a3e","#4a4a6e"],src:"https://cdn.focusflowmusic.top/27 - Kinetic Stasis.mp3" },
  { id:28, title:"Latency Interval",             artist:"FocusFlow",  duration:226,  genre:"Ambient",  cover:["#1a3a3e","#3a5a5e"],src:"https://cdn.focusflowmusic.top/28 - Latency Interval.mp3" },
  { id:29, title:"Lattice Vibration",            artist:"FocusFlow",  duration:178,  genre:"Ambient",  cover:["#2a3a5e","#4a5a8e"],src:"https://cdn.focusflowmusic.top/29 - Lattice Vibration .mp3" },
  { id:30, title:"Obdurate Core",                artist:"FocusFlow",  duration:315,  genre:"Ambient",  cover:["#3a2a2e","#6a4a4e"],src:"https://cdn.focusflowmusic.top/30 - Obdurate Core.mp3" },
  { id:31, title:"Recursive Cold",              artist:"FocusFlow",  duration:252,  genre:"Ambient",  cover:["#1a2a4e","#3a4a7e"],src:"https://cdn.focusflowmusic.top/31 - Recursive Cold.mp3" },
  { id:32, title:"Silicate Void",                artist:"FocusFlow",  duration:247,  genre:"Ambient",  cover:["#2a3a3a","#4a5a5a"],src:"https://cdn.focusflowmusic.top/32 - Silicate Void.mp3" },
  { id:33, title:"Thermal Inertia",              artist:"FocusFlow",  duration:337,  genre:"Ambient",  cover:["#3a2a1e","#6a4a3e"],src:"https://cdn.focusflowmusic.top/33 - Thermal Inertia.mp3" },
  { id:34, title:"Vitreous Flow",               artist:"FocusFlow",  duration:239,  genre:"Ambient",  cover:["#1a3a5a","#3a6a8a"],src:"https://cdn.focusflowmusic.top/34 - Vitreous Flow.mp3" },
  { id:35, title:"Achromatic Horizon",          artist:"FocusFlow",  duration:231,  genre:"Ambient",  cover:["#2a2a2a","#5a5a5a"], src:"https://cdn.focusflowmusic.top/35 - Achromatic Horizon.mp3" },
  { id:36, title:"Algorithmic Rigor",           artist:"FocusFlow",  duration:479,  genre:"Ambient",  cover:["#1a1a3e","#3a3a6e"], src:"https://cdn.focusflowmusic.top/36 - Algorithmic Rigor.mp3" },
  { id:37, title:"Axiomatic Silence",           artist:"FocusFlow",  duration:279,  genre:"Ambient",  cover:["#0a2a3e","#2a4a6e"], src:"https://cdn.focusflowmusic.top/37 - Axiomatic Silence.mp3" },
  { id:38, title:"Bandwidth Constraint",         artist:"FocusFlow",  duration:346,  genre:"Ambient",  cover:["#1a3a4e","#3a5a7e"], src:"https://cdn.focusflowmusic.top/38 - Bandwidth Constraint.mp3" },
  { id:39, title:"Bose-Einstein Condensate",   artist:"FocusFlow",  duration:479,  genre:"Ambient",  cover:["#0a1a3e","#2a3a6e"], src:"https://cdn.focusflowmusic.top/39 - Bose-Einstein Condensate.mp3" },
  { id:40, title:"Cognitive Decoupling",         artist:"FocusFlow",  duration:270,  genre:"Ambient",  cover:["#2a1a3e","#4a3a6e"], src:"https://cdn.focusflowmusic.top/40 - Cognitive Decoupling.mp3" },
  { id:41, title:"Cryogenic Sleep",             artist:"FocusFlow",  duration:228,  genre:"Ambient",  cover:["#1a2a4e","#3a4a7e"], src:"https://cdn.focusflowmusic.top/41 - Cryogenic Sleep.mp3" },
  { id:42, title:"Crystalline Anisotropy",      artist:"FocusFlow",  duration:204,  genre:"Ambient",  cover:["#1a3a5e","#3a6a8e"], src:"https://cdn.focusflowmusic.top/42 - Crystalline Anisotropy.mp3" },
  { id:43, title:"Crystalline Lattice",          artist:"FocusFlow",  duration:263,  genre:"Ambient",  cover:["#2a3a5e","#4a6a8e"], src:"https://cdn.focusflowmusic.top/43 - Crystalline Lattice.mp3" },
  { id:44, title:"Cybernetic Atrophy",          artist:"FocusFlow",  duration:479,  genre:"Ambient",  cover:["#1a1a2e","#3a3a5e"], src:"https://cdn.focusflowmusic.top/44 - Cybernetic Atrophy.mp3" },
  { id:45, title:"Enthalpy Null",               artist:"FocusFlow",  duration:234,  genre:"Ambient",  cover:["#2a2a3e","#5a5a7e"], src:"https://cdn.focusflowmusic.top/45 - Enthalpy Null.mp3" },
  { id:46, title:"Entropy Suppression",         artist:"FocusFlow",  duration:234,  genre:"Ambient",  cover:["#1a2a3a","#3a4a6a"], src:"https://cdn.focusflowmusic.top/46 - Entropy Suppression.mp3" },
  { id:47, title:"Formal Verification", artist:"FocusFlow", duration:279, genre:"Ambient", cover:["#cb3b49","#653301"], src:"https://cdn.focusflowmusic.top/47 - Formal Verification.mp3" },
  { id:48, title:"Glacier Dialtone", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#f07090","#907050"], src:"https://cdn.focusflowmusic.top/48 - Glacier Dialtone.mp3" },
  { id:49, title:"Glass Breathing", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#152517","#bbad1f"], src:"https://cdn.focusflowmusic.top/49 - Glass Breathing.mp3" },
  { id:50, title:"Glass Lungs Pulse", artist:"FocusFlow", duration:217, genre:"Ambient", cover:["#3a5a5e","#26ea6e"], src:"https://cdn.focusflowmusic.top/50 - Glass Lungs Pulse.mp3" },
  { id:51, title:"Glassy Lifesupport", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#5f0fa5","#51273d"], src:"https://cdn.focusflowmusic.top/51 - Glassy Lifesupport.mp3" },
  { id:52, title:"Heuristic Dissonance", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#84442c","#7c640c"], src:"https://cdn.focusflowmusic.top/52 - Heuristic Dissonance.mp3" },
  { id:53, title:"Homeostatic Loop", artist:"FocusFlow", duration:214, genre:"Ambient", cover:["#a97973","#a7a15b"], src:"https://cdn.focusflowmusic.top/53 - Homeostatic Loop.mp3" },
  { id:54, title:"Impulse Response", artist:"FocusFlow", duration:626, genre:"Ambient", cover:["#ce2eba","#12de2a"], src:"https://cdn.focusflowmusic.top/54 - Impulse Response.mp3" },
  { id:55, title:"Isothermal Compression", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#f36341","#3d1b79"], src:"https://cdn.focusflowmusic.top/55 - Isothermal Compression.mp3" },
  { id:56, title:"Kinetic Erasure", artist:"FocusFlow", duration:239, genre:"Ambient", cover:["#181888","#685848"], src:"https://cdn.focusflowmusic.top/56 - Kinetic Erasure.mp3" },
  { id:57, title:"Life-Support Glass", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#3d4d0f","#939517"], src:"https://cdn.focusflowmusic.top/57 - Life-Support Glass.mp3" },
  { id:58, title:"Life-Support Glassware", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#620256","#bed266"], src:"https://cdn.focusflowmusic.top/58 - Life-Support Glassware.mp3" },
  { id:59, title:"Life-Support Metaphor", artist:"FocusFlow", duration:234, genre:"Ambient", cover:["#87379d","#290f35"], src:"https://cdn.focusflowmusic.top/59 - Life-Support Metaphor.mp3" },
  { id:60, title:"Lifeboat Syntax", artist:"FocusFlow", duration:170, genre:"Ambient", cover:["#ac6c24","#544c04"], src:"https://cdn.focusflowmusic.top/60 - Lifeboat Syntax.mp3" },
  { id:61, title:"Lifeline Chlorine", artist:"FocusFlow", duration:194, genre:"Ambient", cover:["#d1216b","#7f8953"], src:"https://cdn.focusflowmusic.top/61 - Lifeline Chlorine.mp3" },
  { id:62, title:"Phenomenological Void", artist:"FocusFlow", duration:626, genre:"Ambient", cover:["#f656b2","#aac622"], src:"https://cdn.focusflowmusic.top/62 - Phenomenological Void.mp3" },
  { id:63, title:"Predicate Logic", artist:"FocusFlow", duration:190, genre:"Ambient", cover:["#1b0b39","#150371"], src:"https://cdn.focusflowmusic.top/63 - Predicate Logic.mp3" },
  { id:64, title:"Quantum Decohherence", artist:"FocusFlow", duration:218, genre:"Ambient", cover:["#404080","#404040"], src:"https://cdn.focusflowmusic.top/64 - Quantum Decohherence.mp3" },
  { id:65, title:"Singularity Horizon", artist:"FocusFlow", duration:167, genre:"Ambient", cover:["#657507","#6b7d0f"], src:"https://cdn.focusflowmusic.top/65 - Singularity Horizon.mp3" },
  { id:66, title:"Solipsistic Static", artist:"FocusFlow", duration:152, genre:"Ambient", cover:["#8a2a4e","#96ba5e"], src:"https://cdn.focusflowmusic.top/66 - Solipsistic Static.mp3" },
  { id:67, title:"Steady State Error", artist:"FocusFlow", duration:208, genre:"Ambient", cover:["#af5f95","#01f72d"], src:"https://cdn.focusflowmusic.top/67 - Steady State Error.mp3" },
  { id:68, title:"Stethoscope Lattice", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#d4141c","#2c347c"], src:"https://cdn.focusflowmusic.top/68 - Stethoscope Lattice.mp3" },
  { id:69, title:"Stochastic Resonance", artist:"FocusFlow", duration:208, genre:"Ambient", cover:["#f94963","#57714b"], src:"https://cdn.focusflowmusic.top/69 - Stochastic Resonance.mp3" },
  { id:70, title:"Superfluidity", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#1e7eaa","#82ae1a"], src:"https://cdn.focusflowmusic.top/70 - Superfluidity.mp3" },
  { id:71, title:"Tectonic Compression", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#433331","#adeb69"], src:"https://cdn.focusflowmusic.top/71 - Tectonic Compression.mp3" },
  { id:72, title:"Tautological Drift", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#686878","#182838"], src:"https://cdn.focusflowmusic.top/72 - Tautological Drift.mp3" },
  { id:73, title:"Vital Glasslight", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#8d1dbf","#436507"], src:"https://cdn.focusflowmusic.top/73 - Vital Glasslight.mp3" },
  { id:74, title:"Vitreous Isomorphism", artist:"FocusFlow", duration:233, genre:"Ambient", cover:["#b25246","#6ea256"], src:"https://cdn.focusflowmusic.top/74 - Vitreous Isomorphism.mp3" },
  { id:75, title:"Zero-Point Fluctuation", artist:"FocusFlow", duration:260, genre:"Ambient", cover:["#d7078d","#99df25"], src:"https://cdn.focusflowmusic.top/75 - Zero-Point Fluctuation.mp3" },
  { id:76, title:"Amorphous Solid", artist:"FocusFlow", duration:305, genre:"Ambient", cover:["#fc3c14","#041c74"], src:"https://cdn.focusflowmusic.top/76 - Amorphous Solid.mp3" },
  { id:77, title:"Anoxic Basin", artist:"FocusFlow", duration:220, genre:"Ambient", cover:["#21715b","#2f5943"], src:"https://cdn.focusflowmusic.top/77 - Anoxic Basin.mp3" },
  { id:78, title:"Chiral Symmetry", artist:"FocusFlow", duration:296, genre:"Ambient", cover:["#4626a2","#5a9612"], src:"https://cdn.focusflowmusic.top/78 - Chiral Symmetry.mp3" },
  { id:79, title:"Deterministic Automaton", artist:"FocusFlow", duration:252, genre:"Ambient", cover:["#6b5b29","#85d361"], src:"https://cdn.focusflowmusic.top/79 - Deterministic Automaton.mp3" },
  { id:80, title:"Isotropic Matrix", artist:"FocusFlow", duration:283, genre:"Ambient", cover:["#901070","#b01030"], src:"https://cdn.focusflowmusic.top/80 - Isotropic Matrix.mp3" },
  { id:81, title:"Lattice Dislocation", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#b545b7","#1b4d7f"], src:"https://cdn.focusflowmusic.top/81 - Lattice Dislocation.mp3" },
  { id:82, title:"Manifold Alignment-f", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#da7a3e","#468a4e"], src:"https://cdn.focusflowmusic.top/82 - Manifold Alignment-f.mp3" },
  { id:83, title:"Non-Linear Decoupling", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#ff2f85","#71c71d"], src:"https://cdn.focusflowmusic.top/83 - Non-Linear Decoupling.mp3" },
  { id:84, title:"Asymptotic Bound", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#24640c","#9c046c"], src:"https://cdn.focusflowmusic.top/84 - Asymptotic Bound.mp3" },
  { id:85, title:"Asymptotic Freedom", artist:"FocusFlow", duration:214, genre:"Ambient", cover:["#491953","#07413b"], src:"https://cdn.focusflowmusic.top/85 - Asymptotic Freedom.mp3" },
  { id:86, title:"Benthic Pressure", artist:"FocusFlow", duration:385, genre:"Ambient", cover:["#6e4e9a","#327e0a"], src:"https://cdn.focusflowmusic.top/86 - Benthic Pressure.mp3" },
  { id:87, title:"Bitstream Isolation", artist:"FocusFlow", duration:273, genre:"Ambient", cover:["#930321","#5dbb59"], src:"https://cdn.focusflowmusic.top/87 - Bitstream Isolation.mp3" },
  { id:88, title:"Combinatorial Topology", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#b83868","#88f828"], src:"https://cdn.focusflowmusic.top/88 - Combinatorial Topology.mp3" },
  { id:89, title:"Degenerate Matter", artist:"FocusFlow", duration:296, genre:"Ambient", cover:["#dd6daf","#b33577"], src:"https://cdn.focusflowmusic.top/89 - Degenerate Matter.mp3" },
  { id:90, title:"Empirical Limit", artist:"FocusFlow", duration:269, genre:"Ambient", cover:["#022236","#1e7246"], src:"https://cdn.focusflowmusic.top/90 - Empirical Limit.mp3" },
  { id:91, title:"Interstellar Dark", artist:"FocusFlow", duration:209, genre:"Ambient", cover:["#27577d","#49af15"], src:"https://cdn.focusflowmusic.top/91 - Interstellar Dark.mp3" },
  { id:92, title:"Orthogonal Vector", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#4c0c04","#74ec64"], src:"https://cdn.focusflowmusic.top/92 - Orthogonal Vector.mp3" },
  { id:93, title:"Asymptotic Decay", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#71414b","#9f2933"], src:"https://cdn.focusflowmusic.top/93 - Asymptotic Decay.mp3" },
  { id:94, title:"Austenite Residual", artist:"FocusFlow", duration:245, genre:"Ambient", cover:["#967692","#0a6602"], src:"https://cdn.focusflowmusic.top/94 - Austenite Residual.mp3" },
  { id:95, title:"Borel Measure", artist:"FocusFlow", duration:267, genre:"Ambient", cover:["#bb2b19","#35a351"], src:"https://cdn.focusflowmusic.top/95 - Borel Measure.mp3" },
  { id:96, title:"Cosmic Microwave Background", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#e06060","#60e020"], src:"https://cdn.focusflowmusic.top/96 - Cosmic Microwave Background.mp3" },
  { id:97, title:"Gluon Condensate", artist:"FocusFlow", duration:330, genre:"Ambient", cover:["#0515a7","#8b1d6f"], src:"https://cdn.focusflowmusic.top/97 - Gluon Condensate.mp3" },
  { id:98, title:"Hadopelagic Void", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#2a4a2e","#b65a3e"], src:"https://cdn.focusflowmusic.top/98 - Hadopelagic Void.mp3" },
  { id:99, title:"Null Operator", artist:"FocusFlow", duration:296, genre:"Ambient", cover:["#4f7f75","#21970d"], src:"https://cdn.focusflowmusic.top/99 - Null Operator.mp3" },
  { id:100, title:"Subthermal Drift", artist:"FocusFlow", duration:167, genre:"Ambient", cover:["#7434bc","#4cd45c"], src:"https://cdn.focusflowmusic.top/100 - Subthermal Drift.mp3" },
  { id:101, title:"Thermal Desorption", artist:"FocusFlow", duration:198, genre:"Ambient", cover:["#996943","#77112b"], src:"https://cdn.focusflowmusic.top/101 - Thermal Desorption.mp3" },
  { id:102, title:"Vacuum Polarization", artist:"FocusFlow", duration:211, genre:"Ambient", cover:["#be1e8a","#a24e7a"], src:"https://cdn.focusflowmusic.top/102 - Vacuum Polarization.mp3" },
  { id:103, title:"Attenuation Matrix", artist:"FocusFlow", duration:268, genre:"Ambient", cover:["#e35311","#0d8b49"], src:"https://cdn.focusflowmusic.top/103 - Attenuation Matrix.mp3" },
  { id:104, title:"Bathypelagic Zone", artist:"FocusFlow", duration:188, genre:"Ambient", cover:["#080858","#38c818"], src:"https://cdn.focusflowmusic.top/104 - Bathypelagic Zone.mp3" },
  { id:105, title:"Event Horizon Inversion", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#2d3d9f","#630567"], src:"https://cdn.focusflowmusic.top/105 - Event Horizon Inversion.mp3" },
  { id:106, title:"Martensitic Phase", artist:"FocusFlow", duration:235, genre:"Ambient", cover:["#527226","#8e4236"], src:"https://cdn.focusflowmusic.top/106 - Martensitic Phase.mp3" },
  { id:107, title:"Acoustic Ohmic Loss", artist:"FocusFlow", duration:264, genre:"Ambient", cover:["#77276d","#b97f05"], src:"https://cdn.focusflowmusic.top/107 - Acoustic Ohmic Loss.mp3" },
  { id:108, title:"Barycentric Datum", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#9c5cb4","#24bc54"], src:"https://cdn.focusflowmusic.top/108 - Barycentric Datum.mp3" },
  { id:109, title:"Glucose Pulse", artist:"FocusFlow", duration:227, genre:"Ambient", cover:["#c1113b","#4ff923"], src:"https://cdn.focusflowmusic.top/109 - Glucose Pulse.mp3" },
  { id:110, title:"Interstellar Extinction", artist:"FocusFlow", duration:343, genre:"Ambient", cover:["#e64682","#7a3672"], src:"https://cdn.focusflowmusic.top/110 - Interstellar Extinction.mp3" },
  { id:111, title:"Asymptotic Flatness", artist:"FocusFlow", duration:204, genre:"Ambient", cover:["#0b7b09","#a57341"], src:"https://cdn.focusflowmusic.top/111 - Asymptotic Flatness.mp3" },
  { id:112, title:"Boundary Condition Zero", artist:"FocusFlow", duration:162, genre:"Ambient", cover:["#303050","#10b010"], src:"https://cdn.focusflowmusic.top/112 - Boundary Condition Zero.mp3" },
  { id:113, title:"Hausdorff Dimension", artist:"FocusFlow", duration:221, genre:"Ambient", cover:["#556597","#3bed5f"], src:"https://cdn.focusflowmusic.top/113 - Hausdorff Dimension.mp3" },
  { id:114, title:"Laminar Flow Constraint", artist:"FocusFlow", duration:219, genre:"Ambient", cover:["#7a1a1e","#662a2e"], src:"https://cdn.focusflowmusic.top/114 - Laminar Flow Constraint.mp3" },
  { id:115, title:"Orthogonal Complement", artist:"FocusFlow", duration:239, genre:"Ambient", cover:["#9f4f65","#91677d"], src:"https://cdn.focusflowmusic.top/115 - Orthogonal Complement.mp3" },
  { id:116, title:"Kinematic Impedance", artist:"FocusFlow", duration:204, genre:"Ambient", cover:["#c404ac","#bca44c"], src:"https://cdn.focusflowmusic.top/116 - Kinematic Impedance.mp3" },
  { id:117, title:"Viscous Dissipation", artist:"FocusFlow", duration:189, genre:"Ambient", cover:["#e93933","#27e11b"], src:"https://cdn.focusflowmusic.top/117 - Viscous Dissipation.mp3" },
  { id:118, title:"Absolute Zero Pulse", artist:"FocusFlow", duration:239, genre:"Ambient", cover:["#232946","#4a5a8a"], src:"https://cdn.focusflowmusic.top/118 - Absolute Zero Pulse.mp3" },
  { id:119, title:"Collapse at Absolute Zero", artist:"FocusFlow", duration:261, genre:"Ambient", cover:["#1a1a2e","#3a3a8e"], src:"https://cdn.focusflowmusic.top/119 - Collapse at Absolute Zero.mp3" },
  { id:120, title:"Extinction Strobe", artist:"FocusFlow", duration:479, genre:"Ambient", cover:["#3e2d1e","#6b4a3a"], src:"https://cdn.focusflowmusic.top/120 - Extinction Strobe.mp3" },
  { id:121, title:"Glacial Neuron", artist:"FocusFlow", duration:238, genre:"Ambient", cover:["#30223a","#5d4470"], src:"https://cdn.focusflowmusic.top/121 - Glacial Neuron.mp3" },
  { id:122, title:"Hypothermia Band", artist:"FocusFlow", duration:292, genre:"Ambient", cover:["#2c3e50","#4a6fa5"], src:"https://cdn.focusflowmusic.top/122 - Hypothermia Band.mp3" },
  { id:123, title:"Liquid Nitrogen Circuit", artist:"FocusFlow", duration:325, genre:"Ambient", cover:["#30223a","#5d4470"], src:"https://cdn.focusflowmusic.top/123 - Liquid Nitrogen Circuit.mp3" },
  { id:124, title:"Oscillation at -4°", artist:"FocusFlow", duration:225, genre:"Ambient", cover:["#12303a","#2f6b78"], src:"https://cdn.focusflowmusic.top/124 - Oscillation at -4°.mp3" },
];

const EQ_BARS = [4, 8, 6, 12, 7, 5, 10, 6, 9, 5, 8, 4, 7, 11, 5, 9, 6, 8, 4, 7, 10, 5, 8, 6, 9, 7, 5, 8, 6, 7, 5, 8, 6, 9, 6, 8, 5, 7, 9, 6, 8, 5, 7, 9, 6, 8, 6, 7, 8, 9, 10, 11, 12, 4, 5, 6, 7, 8, 9, 10, 11, 12, 4, 5, 6, 7, 8, 9, 10, 11, 12, 4, 5, 6, 7, 8, 9, 10, 11, 12, 4, 5, 6, 7, 8, 9, 10, 11, 12, 4, 5, 6, 7, 8, 9, 10, 11, 12, 4, 5, 6, 7, 8, 9, 10, 11, 12, 4, 5, 6, 7, 8, 9, 10, 11, 12, 4];

const TOTAL_SECS      = 3600;
const TIMER_KEY       = 'ffTimer_v2';
const MAX_FREE        = 3600;

let currentUid  = null;
let currentSongId = null;
let isPlaying   = false;
let loopMode    = 1;   // 0=off, 1=list, 2=single
let isShuffle   = false;
let isMuted     = false;
let globalVolume = parseFloat(localStorage.getItem('globalVolume') || '0.7');
let prevVolume   = globalVolume;

let timerSecondsLeft = MAX_FREE;
let timerRunning     = false;
let timerInterval    = null;
let currentUser      = null;

function songById(id)  { return SONGS.find(s => s.id === id); }
function fmtDur(s)    { return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; }

/* ============================================================
   REAL AUDIO PLAYER
   ============================================================ */
const realAudio = document.getElementById('real-audio');

realAudio.addEventListener('timeupdate', () => {
  if (realAudio.duration) {
    const current = Math.floor(realAudio.currentTime);
    document.getElementById('p-current').textContent = fmtDur(current);
    const pct = (realAudio.currentTime / realAudio.duration) * 100;
    document.getElementById('progress-bar').style.width = pct + '%';
    document.getElementById('progress-slider').value = pct;
  }
});

realAudio.addEventListener('ended', () => {
  if (loopMode === 2) { realAudio.currentTime = 0; realAudio.play(); }
  else { playNext(); }
});

realAudio.addEventListener('error', (e) => {
  console.error('Audio error:', e);
  showToast('Audio failed to load — trying the next track');
  setTimeout(() => playNext(), 500);
});

/* ============================================================
   FREE TIMER
   ============================================================ */
let isUnlimited = false; // true while signed in: an account means unlimited listening

function loadTimer() {
  const stored = JSON.parse(localStorage.getItem(TIMER_KEY) || 'null');
  const today  = new Date().toDateString();
  if (stored && stored.date === today) {
    timerSecondsLeft = stored.secs;
  } else {
    // New day: reset to full 1-hour free quota
    timerSecondsLeft = MAX_FREE;
    localStorage.removeItem(TIMER_KEY);
  }
  updateTimerUI();
  // Do NOT auto-start the timer here.
  // Timer only ticks when the user is actively playing music (started in playSong/resumePlayer).
}

function startFreeTimer() {
  if (isUnlimited) return; // signed in: unlimited listening, no countdown
  if (timerRunning || timerSecondsLeft <= 0) return;

  timerRunning = true;
  timerInterval = setInterval(() => {
    if (timerSecondsLeft <= 0) {
      clearInterval(timerInterval); timerRunning = false;
      updateTimerUI();
      pausePlayer();
      openModal('hard');
      return;
    }

    timerSecondsLeft--;
    localStorage.setItem(TIMER_KEY, JSON.stringify({ date: new Date().toDateString(), secs: timerSecondsLeft }));
    updateTimerUI();
  }, 1000);
}

function pauseFreeTimer() {
  clearInterval(timerInterval); timerRunning = false;
}

function updateTimerUI() {
  const bar = document.getElementById('timer-bar');
  if (!bar) return;
  if (isUnlimited) {
    bar.style.width = '100%';
    bar.style.background = ''; // .free-timer-bar.is-member owns the colour
    return;
  }
  bar.style.background = '';
  if (timerSecondsLeft <= 0) {
    bar.style.width = '0%';
  } else {
    bar.style.width = (timerSecondsLeft / TOTAL_SECS * 100) + '%';
  }
}

/* ============================================================
   UPGRADE MODAL
   ============================================================ */
function openModal(context) {
  const modal    = document.getElementById('upgrade-modal');
  const iconEl   = document.getElementById('modal-icon');
  const titleEl  = document.getElementById('modal-title');
  const msgEl    = document.getElementById('modal-msg');
  const btnPri   = document.getElementById('modal-btn-primary');
  const btnSec   = document.getElementById('modal-btn-secondary');
  if (!modal) return;

  if (titleEl) titleEl.textContent = 'Your Free Session Is Over';
  if (msgEl)   msgEl.innerHTML     = "You've used your 1-hour free listening for today.<br>Create a free account to listen without limits.";
  if (btnPri)  btnPri.textContent  = 'Create a Free Account';
  if (btnSec)  btnSec.style.display = 'none';

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('upgrade-modal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    document.getElementById('auth-password').readOnly = true;
  }
}

/* ============================================================
   PLAYER CONTROLS
   ============================================================ */
function playSong(id) {
  if (!isUnlimited && timerSecondsLeft <= 0) { openModal('hard'); return; }
  if (currentSongId === id && isPlaying) { pausePlayer(); return; }
  if (currentSongId === id && !isPlaying) { resumePlayer(); return; }
  currentSongId = id;
  isPlaying = true;
  const song = songById(id);
  document.getElementById('p-title').textContent  = song.title;
  document.getElementById('p-artist').textContent = `${song.artist} · ${song.genre}`;
  document.getElementById('btn-play-main').classList.add('is-playing');
  realAudio.src = song.src;
  realAudio.volume = globalVolume;
  realAudio.play().catch(err => {
    console.error('Play failed:', err);
    showToast('Playback failed — check your browser autoplay settings');
  });
  document.getElementById('p-total').textContent = fmtDur(song.duration);
  startFreeTimer();
  renderSongs(getFilteredSorted());
}

function pausePlayer() {
  isPlaying = false;
  document.getElementById('btn-play-main').classList.remove('is-playing');
  realAudio.pause();
  pauseFreeTimer();
  renderSongs(getFilteredSorted());
}

function resumePlayer() {
  if (!isUnlimited && timerSecondsLeft <= 0) { openModal('hard'); return; }
  isPlaying = true;
  document.getElementById('btn-play-main').classList.add('is-playing');
  realAudio.play().catch(err => console.error('Resume failed:', err));
  startFreeTimer();
  renderSongs(getFilteredSorted());
}

function togglePlay() {
  if (!currentSongId) {
    if (activeSongs.length) playSong(activeSongs[0].id);
    return;
  }
  if (isPlaying) pausePlayer(); else resumePlayer();
}

function playNext() {
  if (!currentSongId || activeSongs.length === 0) return;
  const idx = activeSongs.findIndex(s => s.id === currentSongId);
  if (idx < 0) return;
  if (idx < activeSongs.length - 1) {
    playSong(activeSongs[idx + 1].id);
  } else {
    if (loopMode === 1) playSong(activeSongs[0].id);
    else if (loopMode === 0) { pausePlayer(); currentSongId = null; }
  }
}

function playPrev() {
  if (!currentSongId || activeSongs.length === 0) return;
  const idx = activeSongs.findIndex(s => s.id === currentSongId);
  if (idx <= 0) { playSong(activeSongs[activeSongs.length - 1].id); return; }
  playSong(activeSongs[idx - 1].id);
}

function seekTo(v) {
  if (!realAudio.duration) return;
  const targetTime = (v / 100) * realAudio.duration;
  realAudio.currentTime = targetTime;
  document.getElementById('p-current').textContent = fmtDur(Math.floor(targetTime));
}

function setVolume(v) {
  globalVolume = parseFloat(v);
  isMuted = (globalVolume === 0);
  realAudio.volume = globalVolume;
  localStorage.setItem('globalVolume', globalVolume);
  const icon = document.getElementById('volume-slider').parentElement.querySelector('.vol-icon');
  if (icon) icon.classList.toggle('is-muted', isMuted);
}

function toggleMute() {
  isMuted = !isMuted;
  const icon = document.getElementById('volume-slider').parentElement.querySelector('.vol-icon');
  if (isMuted) {
    prevVolume = globalVolume;
    globalVolume = 0;
    document.getElementById('volume-slider').value = 0;
    if (icon) icon.classList.add('is-muted');
  } else {
    globalVolume = prevVolume || 0.7;
    document.getElementById('volume-slider').value = globalVolume;
    if (icon) icon.classList.remove('is-muted');
    localStorage.setItem('globalVolume', globalVolume);
  }
  realAudio.volume = globalVolume;
}

/* ============================================================
   LOOP & SHUFFLE
   ============================================================ */
const LOOP_LABELS = ['Loop off','List loop','Single loop'];
function cycleLoop() {
  loopMode = (loopMode + 1) % 3;
  const btn = document.getElementById('btn-loop');
  btn.classList.toggle('active', loopMode > 0);
  btn.classList.toggle('is-loop-one', loopMode === 2);
  btn.title = LOOP_LABELS[loopMode];
  showToast(LOOP_LABELS[loopMode]);
}

function toggleShuffle() {
  isShuffle = !isShuffle;
  document.getElementById('btn-shuffle').classList.toggle('active', isShuffle);
  showToast(isShuffle ? 'Shuffle on' : 'Shuffle off');
}

/* ============================================================
   SONG LIST RENDERING
   ============================================================ */
let activeSongs = [...SONGS];

/* Same desaturation as catalog.mute_hex, so a re-render keeps the row colours
   identical to the pre-rendered markup. */
function muteHex(value) {
  var raw = String(value || '').replace('#', '');
  if (raw.length !== 6) return '#1e8fff';
  var r = parseInt(raw.slice(0, 2), 16) / 255;
  var g = parseInt(raw.slice(2, 4), 16) / 255;
  var b = parseInt(raw.slice(4, 6), 16) / 255;
  var max = Math.max(r, g, b), min = Math.min(r, g, b);
  var l = (max + min) / 2, h = 0, sat = 0;
  if (max !== min) {
    var d = max - min;
    sat = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  sat *= 0.62;
  l = 0.46 + (l - 0.5) * 0.18;
  l = Math.max(0.24, Math.min(0.66, l));
  function hue2rgb(p, q, t) {
    if (t < 0) t += 1; if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  }
  var r2, g2, b2;
  if (sat === 0) { r2 = g2 = b2 = l; }
  else {
    var q = l < 0.5 ? l * (1 + sat) : l + sat - l * sat;
    var pp = 2 * l - q;
    r2 = hue2rgb(pp, q, h + 1 / 3);
    g2 = hue2rgb(pp, q, h);
    b2 = hue2rgb(pp, q, h - 1 / 3);
  }
  function hex(v) { var s = Math.round(v * 255).toString(16); return s.length === 1 ? '0' + s : s; }
  return '#' + hex(r2) + hex(g2) + hex(b2);
}

function renderSongs(list) {
  activeSongs = list;
  const ol = document.getElementById('song-list');
  if (!ol) return;
  ol.innerHTML = '';
  list.forEach((song, i) => {
    const nowPlaying = (song.id === currentSongId);
    const [c1, c2] = song.cover;
    const eqBars = EQ_BARS.map(h => `<div class="eq-bar" style="height:${h}px"></div>`).join('');
    const li = document.createElement('li');
    li.style.setProperty('--c1', muteHex(song.cover[0]));
    li.style.setProperty('--c2', muteHex(song.cover[1]));
    li.className = 'song-row' + (nowPlaying ? ' playing' : '') +
                   (nowPlaying && !isPlaying ? ' is-paused' : '');
    li.innerHTML = `
      <span class="song-num">${i+1}</span>
      <div class="play-btn" onclick="playSong(${song.id})" role="button" aria-label="Play ${song.title}" tabindex="0"><svg class="ic-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 6.2v11.6a1 1 0 0 0 1.52.85l9.1-5.8a1 1 0 0 0 0-1.7l-9.1-5.8A1 1 0 0 0 9 6.2z"/></svg><svg class="ic-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="8" y="5.5" width="3.2" height="13" rx="1.1"/><rect x="12.8" y="5.5" width="3.2" height="13" rx="1.1"/></svg></div>
      <div class="song-info">
        <div class="song-title">${song.title}</div>
        <div class="song-artist">${song.artist} · ${song.genre}</div>
      </div>
      <span class="song-duration">${fmtDur(song.duration)}</span>`;
    ol.appendChild(li);
  });
}

function getFilteredSorted() {
  const input = document.getElementById('search-input');
  const q = input ? input.value.toLowerCase() : '';
  let list = SONGS.filter(s =>
    s.title.toLowerCase().includes(q) ||
    s.artist.toLowerCase().includes(q) ||
    s.genre.toLowerCase().includes(q)
  );
  const sort = document.getElementById('sort-select')?.value || 'default';
  if (sort === 'az') list.sort((a,b) => a.title.localeCompare(b.title));
  return list;
}

function sortSongs()    { renderSongs(getFilteredSorted()); }
function filterSongs()  { sortSongs(); }


/* ============================================================
   PLAYBACK HANDOFF
   Navigating to a use-case page is a real document load, so the <audio>
   element dies with this one. Save where we were and let the next page pick
   it up; the gap becomes a blip instead of a stop.
   ============================================================ */
const RESUME_KEY = 'ff_resume';
const RESUME_MAX_AGE = 30000;

function saveResumeState() {
  if (!currentSongId) return;
  const song = songById(currentSongId);
  if (!song) return;
  try {
    sessionStorage.setItem(RESUME_KEY, JSON.stringify({
      src: song.src,
      title: song.title,
      time: realAudio.currentTime || 0,
      playing: !realAudio.paused,
      ts: Date.now()
    }));
  } catch (e) { /* private mode, quota — resuming is a nicety */ }
}

function restoreResumeState() {
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(RESUME_KEY) || 'null'); } catch (e) { return; }
  if (!saved || !saved.src || Date.now() - saved.ts > RESUME_MAX_AGE) return;

  const song = SONGS.find(function (s) { return s.src === saved.src; });
  if (!song) return;

  currentSongId = song.id;
  isPlaying = false;
  document.getElementById('p-title').textContent = song.title;
  document.getElementById('p-artist').textContent = song.artist + ' · ' + song.genre;
  document.getElementById('p-total').textContent = fmtDur(song.duration);
  realAudio.src = song.src;
  realAudio.volume = globalVolume;
  try { realAudio.currentTime = saved.time || 0; } catch (e) { /* seek before metadata */ }
  renderSongs(getFilteredSorted());

  if (saved.playing) {
    realAudio.play().then(function () {
      isPlaying = true;
      document.getElementById('btn-play-main').classList.add('is-playing');
      startFreeTimer();
      renderSongs(getFilteredSorted());
    }).catch(function () {
      // Autoplay blocked on a fresh document: the track is loaded and cued,
      // the visitor presses play and lands where they left off.
      isPlaying = false;
      document.getElementById('btn-play-main').classList.remove('is-playing');
      renderSongs(getFilteredSorted());
    });
  }
}

window.addEventListener('pagehide', saveResumeState);
window.addEventListener('beforeunload', saveResumeState);

/* ============================================================
   FIREBASE AUTH
   ============================================================ */
/* Email sign-ups have no photo, and the site logo is not a face. Render the
   initial into a data-URI circle instead. */
function initialAvatar(label) {
  var initial = String(label || '?').trim().charAt(0).toUpperCase() || '?';
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52">' +
    '<rect width="52" height="52" rx="26" fill="#17324f"/>' +
    '<text x="26" y="35" font-family="-apple-system,system-ui,sans-serif" font-size="23" ' +
    'font-weight="600" fill="#8fc4ff" text-anchor="middle">' + initial + '</text></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

firebase.auth().onAuthStateChanged(user => {
  currentUid = user ? user.uid : null;
  if (user) {
    document.getElementById('btn-login').style.display = 'none';
    document.getElementById('user-info').classList.remove('hidden');
    // Prefer a display name, then the local part of the address — a raw
    // "someone@example.com" is long and reads like a debug value in the header.
    const label = user.displayName || (user.email ? user.email.split('@')[0] : 'User');
    document.getElementById('user-avatar').src = user.photoURL || initialAvatar(label);
    document.getElementById('user-name').textContent = label;
  } else {
    document.getElementById('btn-login').style.display = '';
    document.getElementById('user-info').classList.add('hidden');
    renderSongs(getFilteredSorted());
  }
  // A signed-in account is what unlocks unlimited listening — there is no paid tier.
  isUnlimited = !!user;
  // The standalone use-case pages share the quota; this flag lets them tell a
  // member from a guest without loading the Firebase SDK.
  try {
    if (user) localStorage.setItem('ffMember', '1');
    else localStorage.removeItem('ffMember');
  } catch (e) { /* private mode */ }
  updateTimerUI();

  // The quota meter is meaningless once signed in, so the bar becomes a
  // confirmation instead of a countdown.
  const quotaBar = document.getElementById('quota-bar');
  if (quotaBar) quotaBar.classList.toggle('is-member', !!user);
  const guestInfo = document.getElementById('quota-guest');
  const memberInfo = document.getElementById('quota-member');
  if (guestInfo) guestInfo.hidden = !!user;
  if (memberInfo) memberInfo.hidden = !user;

  if (user && postAuthRedirect) {
    const target = postAuthRedirect;
    postAuthRedirect = null;
    window.location.href = target;
  }
});

async function signInWithGoogle() {
  const errorEl = document.getElementById('auth-error');
  errorEl.textContent = '';
  errorEl.style.color = '';
  try {
    const prov = new firebase.auth.GoogleAuthProvider();
    await firebase.auth().signInWithPopup(prov);
    closeAuthModal();
  } catch (e) {
    console.error(e);
    // Closing the consent window is a decision, not a failure — stay quiet.
    if (e.code === 'auth/popup-closed-by-user' ||
        e.code === 'auth/cancelled-popup-request') return;
    errorEl.textContent = friendlyAuthError(e.code) ||
      'Could not sign in with Google. Please try again.';
  }
}

async function signOutUser() {
  await firebase.auth().signOut();
}

/* ============================================================
   AUTH MODAL
   ============================================================ */
let authMode = 'login'; // 'login' or 'signup'
// Set when a use-case page sends a visitor here to sign up; they go back
// to the page they were listening on once the account exists.
let postAuthRedirect = null;

function openAuthModal(mode) {
  const modal = document.getElementById('auth-modal');
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('auth-error').textContent = '';
  document.getElementById('auth-error').style.color = '';
  // readonly keeps password managers from offering to fill a form the visitor
  // has not opened yet; unlock it now that they have.
  document.getElementById('auth-password').readOnly = false;
  switchAuthTab(mode === 'signup' ? 'signup' : 'login');
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    document.getElementById('auth-password').readOnly = true;
  }
}

function switchAuthTab(mode) {
  authMode = mode;
  const tabLogin = document.getElementById('auth-tab-login');
  const tabSignup = document.getElementById('auth-tab-signup');
  const btn = document.getElementById('auth-submit-btn');
  const forgot = document.getElementById('auth-forgot-link');
  const passInput = document.getElementById('auth-password');

  if (authMode === 'signup') {
    tabLogin.classList.remove('active');
    tabSignup.classList.add('active');
    btn.textContent = 'Create Account';
    forgot.style.display = 'none';
    passInput.setAttribute('autocomplete', 'new-password');
  } else {
    tabSignup.classList.remove('active');
    tabLogin.classList.add('active');
    btn.textContent = 'Sign In';
    forgot.style.display = 'inline-block';
    passInput.setAttribute('autocomplete', 'current-password');
  }
  document.getElementById('auth-email').value = '';
  document.getElementById('auth-password').value = '';
  document.getElementById('auth-error').textContent = '';
  document.getElementById('auth-error').style.color = '';
}

async function handleAuthSubmit() {
  const email = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;
  const errorEl = document.getElementById('auth-error');
  errorEl.textContent = '';

  if (!email || !password) { errorEl.textContent = 'Please fill in all fields.'; return; }
  if (password.length < 6) { errorEl.textContent = 'Password must be at least 6 characters.'; return; }

  try {
    if (authMode === 'signup') {
      await firebase.auth().createUserWithEmailAndPassword(email, password);
    } else {
      await firebase.auth().signInWithEmailAndPassword(email, password);
    }
    closeAuthModal();
  } catch (e) {
    console.error(e);
    errorEl.textContent = friendlyAuthError(e.code) || e.message;
  }
}

async function sendPasswordReset() {
  const email = document.getElementById('auth-email').value.trim();
  const errorEl = document.getElementById('auth-error');
  errorEl.textContent = '';
  if (!email) { errorEl.textContent = 'Please enter your email address.'; return; }
  try {
    await firebase.auth().sendPasswordResetEmail(email);
    errorEl.textContent = 'Password reset email sent! Check your inbox.';
    errorEl.style.color = '#4ade80';
  } catch (e) {
    console.error(e);
    errorEl.textContent = friendlyAuthError(e.code) || e.message;
    errorEl.style.color = '';
  }
}

function friendlyAuthError(code) {
  const map = {
    'auth/invalid-email': 'Invalid email address.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/weak-password': 'Password is too weak. Use at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Please try again later.',
    'auth/invalid-credential': 'Invalid email or password.',
    'auth/popup-blocked': 'Your browser blocked the Google sign-in window. Allow pop-ups and try again.',
    'auth/unauthorized-domain': 'Sign-in is not enabled for this address yet.',
    'auth/operation-not-allowed': 'This sign-in method is not enabled.',
    'auth/network-request-failed': 'Network problem. Check your connection and try again.',
    'auth/missing-password': 'Please enter your password.',
  };
  return map[code];
}

// Close modal on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const m = document.getElementById('auth-modal');
    if (m && m.classList.contains('open')) closeAuthModal();
  }
});

/* ============================================================
   TOAST
   ============================================================ */
let toastTimeout;
function showToast(msg, duration) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => t.classList.remove('show'), duration || 5000);
}

/* ============================================================
   KEYBOARD SHORTCUTS
   ============================================================ */
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  switch(e.key) {
    case ' ': case 'Spacebar': e.preventDefault(); togglePlay(); break;
    case 'ArrowLeft':  e.preventDefault(); playPrev(); break;
    case 'ArrowRight': e.preventDefault(); playNext(); break;
    case 's': case 'S': toggleShuffle(); break;
    case 'l': case 'L': cycleLoop(); break;
    case 'm': case 'M': toggleMute(); break;
  }
});

/* ============================================================
   MOBILE NAV
   ============================================================ */
function toggleNav() { document.querySelector('.header-right').classList.toggle('open'); }

/* ============================================================
   INIT
   ============================================================ */
document.getElementById('volume-slider').value = globalVolume;
loadTimer();

// The catalog is pre-rendered inside index.html so crawlers that never run
// JavaScript still see all 122 tracks. Rebuild only if the list is empty.
const songListEl = document.getElementById('song-list');
if (songListEl && songListEl.children.length > 0) {
  activeSongs = SONGS;
} else {
  renderSongs(SONGS);
}
restoreResumeState();

// Deep links from the Join page: ?join=1 opens signup, ?signin=1 opens login.
// This script runs before the modal markup below, so wait for the DOM.
window.addEventListener('DOMContentLoaded', () => {
  const entryParams = new URLSearchParams(window.location.search);
  const mode = entryParams.get('join') === '1' ? 'signup'
             : entryParams.get('signin') === '1' ? 'login'
             : null;
  const next = entryParams.get('next');
  // Same-origin path only: a leading slash, no scheme, no protocol-relative //.
  if (next && next.charAt(0) === '/' && next.charAt(1) !== '/' && next.indexOf('://') === -1) {
    postAuthRedirect = next;
  }
  if (mode) {
    openAuthModal(mode);
    window.history.replaceState({}, document.title, window.location.pathname);
  }
});

// Show keyboard shortcuts hint once
if (!localStorage.getItem('kbHintSeen')) {
  setTimeout(() => {
    showToast('Tip: Space = play · ← → = skip · S = shuffle · L = loop · M = mute');
    localStorage.setItem('kbHintSeen', '1');
  }, 1800);
}
