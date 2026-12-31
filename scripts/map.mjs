// Generate standalone SVGs that GitHub can display without scripts or third-party fonts.
import { writeFileSync } from "node:fs";

const colors = { mint: "#6EE5C0", blue: "#92C3FF", violet: "#C2A5FF" };
const sans = "Arial, Helvetica, sans-serif";

function draw(lang) {
  const local = (en, ru) => lang === "ru" ? ru : en;
  const { mint, blue, violet } = colors;
  const label = (x, y, value, size, color, weight = 400, spacing = 0, anchor = "middle") =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${sans}" font-size="${size}" font-weight="${weight}" letter-spacing="${spacing}" fill="${color}">${value}</text>`;
  const block = (x,y,w,title,caption,tone) =>
    `<g transform="translate(${x} ${y})">
      <rect width="${w}" height="95" rx="16" stroke="${tone}" stroke-opacity=".52" stroke-width="1.5" fill="#121E31"/>
      ${label(w/2,40,title,26,tone,700)}
      ${label(w/2,72,caption,20,"#D0DBEB")}
    </g>`;
  const line = (d,color,optional=false) =>
    `<path d="${d}" stroke="${color}" stroke-width="2.5" fill="none" stroke-linecap="round" ${optional ? 'stroke-dasharray="6 7"' : ''}/>`;
  const dot = (x,y,color) => `<circle cx="${x}" cy="${y}" r="5" fill="${color}"/>`;
  const desc=local(
    "The Space client loads game releases, requests Registry avatars and joins Rust rooms over Socket.IO. The local pilot connects room chat to Guide, Compute and a GPU agent.",
    "Клиент Space загружает игры и аватары из каталога, подключается к комнатам на Rust через Socket.IO. В локальном пилоте чат связан с Guide, Compute и агентом GPU."
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="598" viewBox="0 0 1080 598" role="img" aria-labelledby="title description" xml:lang="${lang}">
  <title id="title">${local("Ekza Space service map","Карта сервисов Ekza Space")}</title>
  <desc id="description">${desc}</desc>
  <defs>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.05" fill="#354661"/></pattern>
    <radialGradient id="halo"><stop stop-color="#21495A"/><stop offset="1" stop-color="#0B1424" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1080" height="598" rx="24" fill="#0B1424"/>
  <rect width="1080" height="598" rx="24" fill="url(#grid)" opacity=".51"/>
  <ellipse cx="540" cy="107" rx="485" ry="100" fill="url(#halo)"/>
  ${label(42,44,local("SERVICE MAP","КАРТА СЕРВИСОВ"),17,"#B2C6DF",700,2.4,"start")}
  ${label(1038,44,"EKZA  /  SPACE",17,mint,700,2.4,"end")}
  <rect x="304" y="58" width="472" height="105" rx="22" fill="#102D36" stroke="${mint}" stroke-width="2"/>
  ${label(540,103,"Ekza Space",35,mint,700)}
  ${label(540,137,"Web  ·  iOS  ·  Android",22,"#DAF7F1")}
  ${line("M540 163 V195 H194 Q184 195 184 205 V254 M540 195 H886 Q896 195 896 205 V254 M540 195 V254",blue)}
  ${[184,540,896].map((x,i)=>`<rect x="${x-94}" y="208" width="188" height="32" fill="#0B1424" rx="13"/>${label(x,231,["Manifest","HTTPS","Socket.IO"][i],21,blue,700)}${dot(x,254,blue)}`).join("")}
  ${block(36,258,296,"Game SDK",local("Game releases","Версии игр"),blue)}
  ${block(392,258,296,"Hub + Registry",local("Accounts &amp; avatars","Аккаунты и аватары"),blue)}
  ${block(748,258,296,local("Rust rooms","Комнаты на Rust"),local("Presence &amp; chat","Игроки и чат"),blue)}
  ${line("M688 305 H748",blue)}
  ${dot(688,305,blue)}${dot(748,305,blue)}
  <rect x="20" y="397" width="1040" height="181" rx="22" fill="#161A30" stroke="#584D77" stroke-dasharray="7 7"/>
  ${label(42,437,local("LOCAL PILOT  /  ORBIT KITTEN","ЛОКАЛЬНЫЙ ПИЛОТ  /  ORBIT KITTEN"),18,violet,700,1.9,"start")}
  ${line("M896 353 V455 M748 507 H688 M392 507 H332",violet,true)}
  ${dot(896,353,violet)}${dot(896,455,violet)}
  ${block(748,459,296,"Guide + Kepos",local("Character &amp; history","Характер и память"),violet)}
  ${block(392,459,296,"Ekza Compute",local("Jobs · PostgreSQL","Задания · PostgreSQL"),violet)}
  ${block(36,459,296,local("GPU agent","Агент GPU"),local("Local Ollama","Локальная Ollama"),violet)}
</svg>\n`;
}

for (const language of ["en", "ru"]) {
  writeFileSync(new URL("../profile/map." + language + ".svg", import.meta.url), draw(language));
}
