(() => {
const phrases = new Map([
["Code ko ratta nahi.","کوڈ رٹنا نہیں۔"],["samajh ke likho.","سمجھ کر لکھیں۔"],
["SAMJH KE SEEKHO · CODE KO APNAO","سمجھ کر سیکھیں · کوڈ کو اپنائیں"],
["Aaj samjho.","آج سمجھیں۔"],["Kal khud banao.","کل خود بنائیں۔"],
["Code ko samjho. Apne haath se banao.","کوڈ کو سمجھیں اور خود بنائیں۔"],
["Har line par socho.","ہر لائن پر غور کریں۔"],
["Aur gehrai se samjho","مزید تفصیل سے سمجھیں"],
["Yeh kya nahi karta","یہ کیا نہیں کرتا"],["Isay kyon seekhna hai","اسے کیوں سیکھنا ہے"],["Tumhari practice","آپ کی مشق"],
["Match nahi mila. Search chhota karo ya doosri zaban chuno.","کوئی نتیجہ نہیں ملا۔ تلاش کے الفاظ مختصر کریں یا دوسری زبان منتخب کریں۔"],
["Roz thori practice karo aur apni typing par bharosa rakho. Pehle sahi type karna seekho, phir speed behtar hoti jayegi.","روزانہ تھوڑی مشق کریں۔ پہلے درست typing پر توجہ دیں، پھر رفتار بہتر ہوتی جائے گی۔"],
["Aaj ka chhota step kal bari improvement ban sakta hai. Aaram se type karo aur har ghalti se seekho.","آج کا چھوٹا قدم کل بڑی بہتری بن سکتا ہے۔ اطمینان سے typing کریں اور ہر غلطی سے سیکھیں۔"],
["Code likhne ke liye typing ke saath focus bhi zaroori hai. Apna waqt lo aur musalsal practice jari rakho.","Code لکھنے کے لیے typing کے ساتھ توجہ بھی ضروری ہے۔ اپنا وقت لیں اور مسلسل مشق جاری رکھیں۔"]
]);
const words = new Map(Object.entries({
"samjho":"سمجھیں","samajh":"سمجھ","seekho":"سیکھیں","seekhna":"سیکھنا","sikho":"سیکھیں","karo":"کریں","banao":"بنائیں","dekho":"دیکھیں","likho":"لکھیں","rakho":"رکھیں","chuno":"چنیں","shuru":"شروع","shuruat":"آغاز","pehle":"پہلے","phir":"پھر","baad":"بعد","agar":"اگر","jab":"جب","kyon":"کیوں","kya":"کیا","kaise":"کیسے","kahan":"کہاں","hai":"ہے","hain":"ہیں","tha":"تھا","thi":"تھی","hota":"ہوتا","hoti":"ہوتی","hote":"ہوتے","karna":"کرنا","karne":"کرنے","mein":"میں","me":"میں","par":"پر","se":"سے","ko":"کو","ka":"کا","ki":"کی","ke":"کے","aur":"اور","ya":"یا","bhi":"بھی","sirf":"صرف","apna":"اپنا","apni":"اپنی","apne":"اپنے","tum":"آپ","tumhari":"آپ کی","tumhare":"آپ کے","hum":"ہم","yeh":"یہ","ye":"یہ","woh":"وہ","is":"اس","us":"اس","ek":"ایک","do":"دو","teen":"تین","sab":"سب","har":"ہر","chhota":"چھوٹا","chhotay":"چھوٹے","bara":"بڑا","bari":"بڑی","asaan":"آسان","asani":"آسانی","rang":"رنگ","jagah":"جگہ","naam":"نام","kaam":"کام","sawal":"سوال","jawab":"جواب","galti":"غلطی","ghalti":"غلطی","sahi":"درست","durust":"درست","zaroori":"ضروری","madad":"مدد","khatam":"ختم"
}));
const skip="script,style,code,pre,textarea,input,kbd,samp";
function translateNode(node){
 const parent=node.parentElement;if(!parent||parent.closest(skip))return;
 let value=node.nodeValue;
 for(const [from,to] of phrases)value=value.split(from).join(to);
 value=value.replace(/\\b[A-Za-z]+\\b/g,w=>words.get(w.toLowerCase())||w);
 if(value!==node.nodeValue){node.nodeValue=value;parent.setAttribute("lang","ur");parent.setAttribute("dir","auto");}
}
function translate(root=document.body){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(translateNode);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>translate(),{once:true});else translate();
new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===3)translateNode(n);else if(n.nodeType===1)translate(n);}))).observe(document.body,{childList:true,subtree:true});
document.querySelectorAll(".social-proof,.followers,.follower-count,[data-followers],#followers").forEach(el=>el.remove());
})();