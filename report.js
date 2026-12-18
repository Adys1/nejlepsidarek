(function(){
const $=id=>document.getElementById(id);
const reportDialog=$("reportDialog");
    const reportMessage=$("reportMessage");
    $("reportOpen").addEventListener("click",()=>{reportDialog.hidden=false;reportMessage.focus();});
    $("reportClose").addEventListener("click",()=>{reportDialog.hidden=true;$("reportOpen").focus();});
    reportDialog.addEventListener("click",event=>{if(event.target===reportDialog)reportDialog.hidden=true;});
    document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!reportDialog.hidden){reportDialog.hidden=true;$("reportOpen").focus();}});
    // Po nasazení e-mailového Workeru sem vlož jeho URL.
    const REPORT_API_URL = "https://nejlepsi-darek-report.darkomat.workers.dev";
    $("reportCopy").addEventListener("click",async()=>{
      const description=reportMessage.value.trim();
      const status=$("reportStatus"), button=$("reportCopy");
      if(!description){status.textContent="Nejdřív prosím popiš, co se stalo.";reportMessage.focus();return;}
      if(description.length>5000){status.textContent="Popis je příliš dlouhý. Zkrať ho prosím na maximálně 5 000 znaků.";return;}
      if($("reportWebsite").value.trim()) return;
      if(REPORT_API_URL==="DOPLNIT_URL_REPORT_WORKERU"){
        status.textContent="Odesílání ještě není dokončeno – je potřeba nastavit e-mailovou službu.";return;
      }
      button.disabled=true;button.textContent="Odesílám…";status.textContent="";
      try{
        const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),15000);
        const response=await fetch(REPORT_API_URL,{method:"POST",headers:{"Content-Type":"application/json"},signal:ctrl.signal,body:JSON.stringify({description,page:location.href,userAgent:navigator.userAgent})});
        clearTimeout(timer);
        const data=await response.json().catch(()=>({}));
        if(!response.ok||data.ok===false){const err=new Error(data.error||("HTTP "+response.status));err.fromServer=true;throw err;}
        status.style.color="";
        status.textContent="Děkujeme! Hlášení bylo úspěšně odesláno správci webu.";
        reportMessage.value="";
      }catch(error){
        console.error("Odeslání hlášení selhalo:",error);
        status.style.color="#b42318";
        status.textContent=error.fromServer
          ?"Hlášení se nepodařilo odeslat (chyba služby). Zkus to prosím později."
          :"Hlášení se nepodařilo odeslat. Zkontroluj připojení a zkus to prosím znovu.";
      }finally{button.disabled=false;button.textContent="Odeslat hlášení";}
    });
})();
