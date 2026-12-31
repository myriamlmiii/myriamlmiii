'use strict'
// Photographs and explanations of the original projects. Everything here comes from the project reports.
const stories=(()=>{
  const pins=[['3.3 V',1],['5 V',2],['GPIO2',3],['5 V',4],['GPIO3',5],['Ground',6],['GPIO4',7],['GPIO14',8]]
  const at=n=>[n%2?392:426,52+Math.floor((n-1)/2)*40]
  const wire=(y,n,name)=>{
    const [x,py]=at(n)
    // Even pins sit in the outer column, so their wires pass above the inner pin.
    const end=n%2?`H${x}`:`V${py-20}H${x}V${py}`
    return `<path class="w-${name}" d="M146 ${y}H${name==='vcc'?250:name==='gnd'?290:270}${n%2?`V${py}`:''}${end}"/>`
  }
  const wiring=`<svg viewBox="8 20 584 206" role="img" aria-label="DHT11 power goes to pin 2, data to pin 7 and ground to pin 6 of the Raspberry Pi header">
    <rect class="board" x="16" y="40" width="112" height="140" rx="6"/><rect class="sensor" x="30" y="52" width="84" height="74" rx="4"/>
    ${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect class="slot" x="${39+c*18}" y="${60+r*16}" width="11" height="9" rx="1"/>`).join('')).join('')}
    <text x="72" y="160">DHT11</text>
    <rect class="header" x="372" y="28" width="74" height="166" rx="6"/>
    ${wire(72,2,'vcc')}${wire(150,6,'gnd')}${wire(111,7,'data')}
    ${[72,111,150].map(y=>`<circle class="pad" cx="137" cy="${y}" r="8"/>`).join('')}
    ${pins.map(([,n])=>{const [x,y]=at(n);return `<circle class="pin${[2,6,7].includes(n)?' used':''}" cx="${x}" cy="${y}" r="9"/>`}).join('')}
    <text class="l" x="458" y="58">Pin 2, 5 V</text><text class="l" x="458" y="138">Pin 6, ground</text><text class="l" x="262" y="197">Pin 7, data</text>
    <text x="409" y="218">Raspberry Pi</text></svg>`
  const mini=fan=>{
    const inks=['#e32017','#0057b8','#00843d','#f2a900']
    const rows=[34,66,98,130]
    const lines=rows.map((y,i)=>(fan?[52,112]:[i<2?52:112]).map((t,g)=>{
      const end=t+(i-1.5)*5
      return `<path d="M34 ${y}H92L${92+Math.abs(end-y)} ${end}H210" stroke="${inks[i]}"/>`
    }).join('')).join('')
    return `<svg viewBox="0 0 340 160" aria-hidden="true">${lines}${rows.map((y,i)=>`<circle cx="24" cy="${y}" r="11" fill="${inks[i]}"/>`).join('')}
      ${[52,112].map((y,i)=>`<rect x="206" y="${y-17}" width="20" height="34" rx="10"/><text x="236" y="${y+5}">${fan?'Group '+(i+1):'Consumer '+(i+1)}</text>`).join('')}</svg>`
  }
  const code=t=>`<code>${t}</code>`
  return {
    noor:{lead:`<figure class="photo"><img src="noor-iii.jpg" width="1000" height="560" alt="The Noor III solar tower at Ouarzazate, its receiver glowing, with the low sun beside it">
      <figcaption>Noor III solar tower, Ouarzazate. Photo by Marc Lacoste, <a href="https://commons.wikimedia.org/wiki/File:Ouarzazate_Power_Station_Noor_III_Solar_Tower.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Cropped.</figcaption></figure>`},
    climate:{lead:`<figure class="photo"><img src="pi-dht11.jpg" width="960" height="780" alt="Our Raspberry Pi wired to a DHT11 sensor standing in a breadboard">
      <figcaption>The build: a Raspberry Pi reading a DHT11 sensor. Photo from our project report.</figcaption></figure>`,
      body:`<h2>How it is wired</h2><p>Three wires. The sensor board has its own pull-up resistor, so nothing else is needed.</p>${wiring}
      <h2>From sensor to screen</h2><ol class="path">
      <li><b>Sense</b>The DHT11 sends temperature and humidity down one data wire to GPIO4.</li>
      <li><b>Read</b>Python reads the pin with the Adafruit DHT library.</li>
      <li><b>Serve</b>Flask puts the latest reading on a small web server on the Pi.</li>
      <li><b>Check</b>The dashboard asks for data every 5 seconds and rejects anything that is not a number.</li>
      <li><b>Show</b>It updates the display and keeps a history you can download as CSV.</li></ol>
      <p class="team">Built with Maria Chmite, Salim El Ghersse, Nouamane Zanboui and Abdellahi Beddi for CSC 3329, supervised by Nabil Benamar. Fall 2024.</p>`},
    kafka:{body:`<h2>What we built</h2><p>A pipeline that streams web server logs through Kafka, one line at a time.</p>
      <ol class="path"><li><b>Nginx log</b>A web server writes one line for each visit.</li>
      <li><b>Producer</b>A Python script sends each line to the topic ${code('nginx_logs')} and gets a delivery report back.</li>
      <li><b>Kafka</b>The broker saves every line to disk. It runs in Docker next to ZooKeeper.</li>
      <li><b>Consumers</b>Python scripts poll the topic and process each line as it arrives.</li></ol>
      <h2>Two ways to read the same topic</h2><div class="modes">
      <div>${mini(false)}<h3>Share the work</h3><p>Consumers use the same group ID. Each line goes to only one of them, so they finish sooner.</p><a href="#kafka?v0=4&amp;v1=2&amp;v2=1">Show this on the map</a></div>
      <div>${mini(true)}<h3>Give everyone a copy</h3><p>Each consumer has its own group ID. Every group gets every line, so two apps can use the same data.</p><a href="#kafka?v0=4&amp;v1=1&amp;v2=2">Show this on the map</a></div></div>
      <p class="team">Built with Nouamane Zanboui and Adam Sterheltou, supervised by Dr. Tajjeeddine Rachidi. November 2024.</p>`}
  }
})()
