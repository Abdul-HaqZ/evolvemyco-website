import test from "node:test"; import assert from "node:assert";
import { validateConsultation } from "../lib/validation.mjs";
const good={type:"existing",businessType:"Shop / store",location:"Lahore",customers:"Local people",hasWebsite:"no",tools:["Paper register"],goals:["Website"],name:"Test Owner",phone:"+92 300 1234567",locale:"ur",consentMarketResearch:true};
test("accepts valid existing-business submission",()=>{const r=validateConsultation(good);assert.equal(r.ok,true);assert.equal(r.data.locale,"ur");});
test("accepts online-from-scratch",()=>{assert.equal(validateConsultation({...good,type:"online"}).ok,true);});
test("rejects missing name/phone/goals",()=>{const r=validateConsultation({...good,name:"",phone:"123",goals:[]});assert.equal(r.ok,false);assert.ok(r.errors.includes("phone"));});
test("sanitises markup",()=>{const r=validateConsultation({...good,name:"<script>Ali</script>"});assert.ok(!String(r.data.name).includes("<"));});
test("consent defaults false",()=>{assert.equal(validateConsultation({...good,consentMarketResearch:undefined}).data.consentMarketResearch,false);});
