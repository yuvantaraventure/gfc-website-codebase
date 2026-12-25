/* Paste from Firebase console > Project settings > Your apps > Web app. These values are not secret. */
window.GFC_FB={apiKey:"",projectId:""};
/* Public address of one content document; empty until configured */
window.gfcDoc=n=>GFC_FB.projectId&&GFC_FB.apiKey?"https://firestore.googleapis.com/v1/projects/"+GFC_FB.projectId+"/databases/(default)/documents/site/"+n+"?key="+GFC_FB.apiKey:"";
