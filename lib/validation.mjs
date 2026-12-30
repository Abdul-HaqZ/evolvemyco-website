// Shared consultation validation (used by API route + tests).
const clean = (v, max=500) => typeof v === "string" ? v.replace(/[<>\u0000-\u001f]/g,"").trim().slice(0,max) : "";
const arr = (v) => Array.isArray(v) ? v.map(x=>clean(x,80)).filter(Boolean).slice(0,12) : [];
export function validateConsultation(input){
  const errors=[];
  const d={
    type: clean(input?.type,20), businessType: clean(input?.businessType,80),
    location: clean(input?.location,120), customers: clean(input?.customers,80),
    hasWebsite: clean(input?.hasWebsite,20), tools: arr(input?.tools), goals: arr(input?.goals),
    budget: clean(input?.budget,80), name: clean(input?.name,80),
    phone: clean(input?.phone,30), message: clean(input?.message,1000),
    locale: input?.locale==="ur" ? "ur" : "en",
    consentMarketResearch: input?.consentMarketResearch===true,
  };
  if(!["online","existing"].includes(d.type)) errors.push("type");
  if(!d.businessType) errors.push("businessType");
  if(!d.location) errors.push("location");
  if(!d.customers) errors.push("customers");
  if(!["yes","no","unsure"].includes(d.hasWebsite)) errors.push("hasWebsite");
  if(d.goals.length===0) errors.push("goals");
  if(d.name.length<2) errors.push("name");
  const digits=d.phone.replace(/\D/g,"");
  if(digits.length<10||digits.length>15) errors.push("phone");
  return {ok:errors.length===0, errors, data:d};
}
