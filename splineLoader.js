export function initSpline(name){
  const frame = document.getElementById("spline-frame");
  if(name.includes("Luffy")) frame.src = "../public/spline/luffy.html";
  else if(name.includes("Zoro")) frame.src = "../public/spline/zoro.html";
  else if(name.includes("Nami")) frame.src = "../public/spline/nami.html";
  else frame.src = "../public/spline/luffy.html";
}