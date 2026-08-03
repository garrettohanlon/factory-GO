import puppeteer from "puppeteer-core";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new", args:["--no-sandbox","--disable-gpu"] });
const p = await b.newPage();
await p.setViewport({ width: 1280, height: 720, deviceScaleFactor: 2 });
await p.goto("http://localhost:3100/print", { waitUntil: "networkidle0" });
await new Promise(r=>setTimeout(r,700));
for (let i=0;i<7;i++){
  await p.screenshot({ path: `slides/slide-${i+1}.png`, clip:{x:0,y:i*720,width:1280,height:720} });
}
await b.close();
console.log("done");
