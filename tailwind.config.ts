import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}","./lib/**/*.{ts,tsx}"],
  theme:{extend:{
    colors:{forest:{950:"#2E2C22",900:"#444233",800:"#55523F",700:"#6B6752"},emerald2:"#5F7A4E",mint:"#E4E6D8",cream:"#EDEEE8",sand:"#E2E0D2",amber2:"#D9A441",ink:"#2B2A20",muted:"#66634F",line:"rgba(75,73,59,0.18)"},
    fontFamily:{display:["Georgia","'Times New Roman'","'Noto Nastaliq Urdu'","serif"],sans:["-apple-system","BlinkMacSystemFont","'Segoe UI'","Roboto","Arial","'Noto Nastaliq Urdu'","Tahoma","sans-serif"],mono:["ui-monospace","Menlo","Consolas","monospace"]},
    boxShadow:{card:"0 18px 40px -24px rgba(46,44,34,.35)",lift:"0 28px 56px -24px rgba(46,44,34,.45)"},
    maxWidth:{site:"80rem"}
  }},plugins:[]
};
export default config;
