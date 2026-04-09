function startVoice(){
    if(!('webkitSpeechRecognition'in window)){
        alert("Use Chrome");
        return;
    }
    const rec=new webkitSpeechRecognition();
    rec.lang=localStorage.getItem("lang")==="hi"?"hi-IN":"en-IN";
    rec.start();
    rec.onresult=e=>{
        document.getElementById("symptoms").value=
        e.results[0][0].transcript;
    };
}
