var langid='';

var searchString = location.search.substring(1);
var searchPairs = searchString.split('&');

for (var counter=0; counter < searchPairs.length; counter++){
	var eqPos = searchPairs[counter].indexOf('=');
	if (eqPos == -1){
    		continue;
    	}
	var varName = searchPairs[counter].substring(0,eqPos);
	var varValue = searchPairs[counter].substring(eqPos+1);
	this[varName] = unescape(varValue);
}	

function writeSwfObj()
{
	var objStr = '';
	
	objStr = '<OBJECT classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=8,0,0,0" WIDTH="700" HEIGHT="425" id="CPS" ALIGN="middle"><PARAM NAME=movie VALUE="CPS.swf?jsLanguage=' + langid +'">';
	objStr += '<param name="allowScriptAccess" value="sameDomain" /><param name="quality" value="high" /><param name="bgcolor" value="#ffffff" />'
	objStr += '<EMBED src="CPS.swf?jsLanguage=' + langid + '" quality=high bgcolor=#FFFFFF  WIDTH="700" HEIGHT="425" NAME="CPS" ALIGN="middle" TYPE="application/x-shockwave-flash" PLUGINSPAGE="http://www.macromedia.com/go/getflashplayer"></EMBED>';
	
	document.write(objStr);
}