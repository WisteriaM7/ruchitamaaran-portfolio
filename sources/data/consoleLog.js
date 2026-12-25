import * as THREE from 'three/webgpu'

const text = `
██████╗ ██╗   ██╗ ██████╗██╗  ██╗██╗████████╗ █████╗ 
██╔══██╗██║   ██║██╔════╝██║  ██║██║╚══██╔══╝██╔══██╗
██████╔╝██║   ██║██║     ███████║██║   ██║   ███████║
██╔══██╗██║   ██║██║     ██╔══██║██║   ██║   ██╔══██║
██║  ██║╚██████╔╝╚██████╗██║  ██║██║   ██║   ██║  ██║
╚═╝  ╚═╝ ╚═════╝  ╚═════╝╚═╝  ╚═╝╚═╝   ╚═╝   ╚═╝  ╚═╝

██████╗  ██████╗ ██████╗ ████████╗███████╗ ██████╗ ██╗     ██╗ ██████╗ 
██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔════╝██╔═══██╗██║     ██║██╔═══██╗
██████╔╝██║   ██║██████╔╝   ██║   █████╗  ██║   ██║██║     ██║██║   ██║
██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══╝  ██║   ██║██║     ██║██║   ██║
██║     ╚██████╔╝██║  ██║   ██║   ██║     ╚██████╔╝███████╗██║╚██████╔╝
╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝ 

╔═ Intro ═══════════════╗
║ Thank you for visiting Ruchita Maaran's portfolio!
║ AI Engineer | Generative AI • LLM Applications • Agentic AI • Automation
║ M.Sc. AI & ML @ University of Limerick, Ireland
╚═══════════════════════╝

╔═ Socials ═══════════════╗
║ Mail     ⇒ ruchita.maaran@outlook.com
║ Alt Mail ⇒ ruchita.maaran@gmail.com
║ Phone    ⇒ +353 831439174
║ GitHub   ⇒ https://github.com/WisteriaM7
║ LinkedIn ⇒ https://www.linkedin.com/in/ruchita-maaran
╚═══════════════════════╝

╔═ Debug ═══════════════╗
║ You can access the debug mode by adding #debug at the end of the URL and reloading.
║ Press [V] to toggle the free camera.
╚═══════════════════════╝

╔═ Experience Highlights ╗
║ FlyRank AI     ⇒ Backend AI Engineer Intern (Jun 2026 – Present)
║ TheSmartBridge ⇒ ServiceNow SysAdmin Intern (May 2026 – Jul 2026)
║ School of AI   ⇒ AI Engineer (Jan 2026 – Apr 2026) · 25 projects across 10 domains
║ Edunet Found.  ⇒ Cyber Security Intern (Mar 2026 – Apr 2026)
║ KRYLOX LLP     ⇒ Automation & AI Python Intern (Oct 2025 – Dec 2025)
║ TheSmartBridge ⇒ ML / Google Cloud GenAI Intern (Sep 2025 – Jan 2026) · 15+ models
║ Ascendion      ⇒ GenAI Engineer Intern (May 2025 – Sep 2025) · LangGraph & CrewAI
╚═══════════════════════╝

╔═ Credits ═════════════╗
║ Built with Three.js (release: ${THREE.REVISION}), Rapier, GSAP, Howler.js
║ Based on the open-source folio-2025 template (MIT license).
╚═══════════════════════╝
`
let finalText = ''
let finalStyles = []
const stylesSet = {
    letter: 'color: #ffffff; font: 400 1em monospace;',
    pipe: 'color: #D66FFF; font: 400 1em monospace;',
}
let currentStyle = null
for(let i = 0; i < text.length; i++)
{
    const char = text[i]

    const style = char.match(/[╔║═╗╚╝╔╝]/) ? 'pipe' : 'letter'
    if(style !== currentStyle)
    {
        currentStyle = style
        finalText += '%c'

        finalStyles.push(stylesSet[currentStyle])
    }
    finalText += char
}

export default [finalText, ...finalStyles]