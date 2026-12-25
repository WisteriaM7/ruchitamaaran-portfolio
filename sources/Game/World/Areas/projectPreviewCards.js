import * as THREE from 'three/webgpu'

const THEMES = {
    'threejs-journey': {
        project: 'NL2SQL',
        tagline: 'Natural Language → Structured SQL',
        accent: '#38bdf8',
        accent2: '#818cf8',
        bg1: '#0b1026',
        bg2: '#131d3d',
        tags: [ 'Python', 'NLP', 'SQL', 'Database' ],
        repo: 'github.com/WisteriaM7/NL2SQL',
        kind: 'sql',
        slides: [
            { badge: 'OVERVIEW', lines: [ '"Top 5 customers by spend"', '↓  NLP Intent Parser', 'SELECT name, SUM(total)', 'FROM orders GROUP BY name', 'ORDER BY 2 DESC LIMIT 5;' ] },
            { badge: 'SCHEMA & QUERY', lines: [ 'Tables: users · orders · items', 'Auto JOIN path resolution', 'Parameterized safe SQL', 'Zero manual syntax needed' ] },
            { badge: 'HIGHLIGHTS', lines: [ 'Plain-English DB querying', 'Apache 2.0 Open Source', 'Clean Python pipeline', 'Fast query translation' ] }
        ]
    },
    'bonhomme-10-ans': {
        project: 'Grant Proposal Assistant',
        tagline: 'AI Drafting for Researchers & Nonprofits',
        accent: '#f59e0b',
        accent2: '#a855f7',
        bg1: '#1a1126',
        bg2: '#2d1c3d',
        tags: [ 'Python', 'Agentic AI', 'LLMs' ],
        repo: 'github.com/WisteriaM7/AI-Powered.Grant.Proposal.Assistant',
        kind: 'doc',
        slides: [
            { badge: 'OVERVIEW', lines: [ 'Executive Summary   ✓', 'Problem Statement   ✓', 'Methodology & Plan  ✓', 'Budget Breakdown    ✓' ] },
            { badge: 'AGENT WORKFLOW', lines: [ 'Research Agent → Context', 'Writer Agent   → Draft', 'Reviewer Agent → Polish', 'Export ready proposal' ] },
            { badge: 'HIGHLIGHTS', lines: [ 'Built for researchers', 'Structured grant sections', 'MIT Licensed · ★ 1' ] }
        ]
    },
    'madbox': {
        project: 'Road Trip Planner',
        tagline: 'Affordable & Smart Student Getaways',
        accent: '#10b981',
        accent2: '#38bdf8',
        bg1: '#0a1f1c',
        bg2: '#10342f',
        tags: [ 'Python', 'AI Planner', 'Budget' ],
        repo: 'github.com/WisteriaM7/ROAD-TRIP-PLANNER',
        kind: 'map',
        slides: [
            { badge: 'ROUTE MAP', lines: [ 'Origin → Scenic Stop A', 'Stop A → Coastal Town B', 'Town B → Final Getaway', 'Est. Budget: Student-Friendly' ] },
            { badge: 'COST SPLIT', lines: [ 'Fuel & Transport  32%', 'Stay & Hostels    40%', 'Food & Activities 28%', 'Smart per-person total' ] },
            { badge: 'HIGHLIGHTS', lines: [ 'Fun affordable trips', 'Custom stop suggestions', 'Apache 2.0 · ★ 1' ] }
        ]
    },
    'luni': {
        project: 'Athena Core',
        tagline: 'Collaborative Multi-Agent Memory System',
        accent: '#c084fc',
        accent2: '#f472b6',
        bg1: '#140c24',
        bg2: '#241442',
        tags: [ 'Python', 'Multi-Agent', 'Shared Memory' ],
        repo: 'github.com/WisteriaM7/ATHENA-CORE.COLLABORATIVE-MEMORY',
        kind: 'graph',
        slides: [
            { badge: 'MEMORY HUB', lines: [ 'Planner  ⇄  Shared Memory', 'Research ⇄  Shared Memory', 'Analyst  ⇄  Shared Memory', 'Writer   ⇄  Shared Memory' ] },
            { badge: 'ARCHITECTURE', lines: [ 'Specialized agent roles', 'Read / write topic state', 'Zero redundant work', 'Context persists across runs' ] },
            { badge: 'HIGHLIGHTS', lines: [ 'Coordinated AI teams', 'Topic-scoped memory', 'Modular Python design' ] }
        ]
    },
    'scout': {
        project: 'Document Intelligence',
        tagline: 'Collaborative Multi-Agent Doc Analysis',
        accent: '#60a5fa',
        accent2: '#2dd4bf',
        bg1: '#0b1629',
        bg2: '#15294a',
        tags: [ 'Python', 'Multi-Agent', 'Docs' ],
        repo: 'github.com/WisteriaM7/DOCUMENT-INTELLIGENCE-WORKSPACE',
        kind: 'doc',
        slides: [
            { badge: 'WORKSPACE', lines: [ 'Upload PDF / TXT / Notes', 'Auto-chunk & index text', 'Extract key entities', 'Generate instant brief' ] },
            { badge: 'AGENTS', lines: [ 'Reader  → Parse layout', 'Analyst → Find insights', 'QA Bot  → Answer queries' ] },
            { badge: 'HIGHLIGHTS', lines: [ 'Multi-doc Q&A ready', 'Clean structured outputs', 'Built for fast review' ] }
        ]
    },
    'prior': {
        project: 'Incident Response Agent',
        tagline: 'Multi-Agent Cybersecurity Triage',
        accent: '#fb7185',
        accent2: '#f97316',
        bg1: '#1f0c14',
        bg2: '#361321',
        tags: [ 'Python', 'Security', 'Multi-Agent' ],
        repo: 'github.com/WisteriaM7/CYBERSECURITY-INCIDENT-RESPONSE-AGENT',
        kind: 'security',
        slides: [
            { badge: 'SOC TRIAGE', lines: [ '[HIGH]   Suspicious Port Scan', '[MEDIUM] Brute-Force Login', '[LOW]    Config Drift Alert', 'Auto-prioritized playbook' ] },
            { badge: 'REASONING', lines: [ 'Classify → Severity score', 'Correlate → Threat intel', 'Respond → Action steps' ] },
            { badge: 'HIGHLIGHTS', lines: [ 'Faster incident triage', 'Multi-agent reasoning', 'Security ops assistant' ] }
        ]
    },
    'orano': {
        project: 'Network Port Scanner GUI',
        tagline: 'Lightweight TCP Scanner with Tkinter',
        accent: '#22c55e',
        accent2: '#86efac',
        bg1: '#07170e',
        bg2: '#0d2b1a',
        tags: [ 'Python', 'Tkinter', 'TCP', 'GUI' ],
        repo: 'github.com/WisteriaM7/NETWORK-PORT-SCANNER-GUI',
        kind: 'ports',
        slides: [
            { badge: 'SCAN RESULTS', lines: [ '22   SSH    ● OPEN', '80   HTTP   ● OPEN', '443  HTTPS  ● OPEN', '3306 MYSQL  ○ CLOSED' ] },
            { badge: 'FEATURES', lines: [ 'Target host / IP input', 'Custom port range scan', 'Real-time progress UI', 'Exportable scan summary' ] },
            { badge: 'HIGHLIGHTS', lines: [ 'Clean Tkinter GUI', 'Fast socket scanning', 'MIT Licensed' ] }
        ]
    },
    'citrix-redbull': {
        project: 'RFlix Portfolio',
        tagline: 'Streaming-Inspired Developer Portfolio',
        accent: '#e11d48',
        accent2: '#f43f5e',
        bg1: '#120a0d',
        bg2: '#240f17',
        tags: [ 'TypeScript', 'UI/UX', 'Web' ],
        repo: 'github.com/WisteriaM7/ruchita-portfolio',
        kind: 'rflix',
        slides: [
            { badge: 'FEATURED', lines: [ 'RFLIX  ·  PORTFOLIO', 'Browse projects like shows', 'Interactive carousels', 'Responsive dark cinema UI' ] },
            { badge: 'TECH STACK', lines: [ 'TypeScript architecture', 'Smooth hover previews', 'Clean mobile layout' ] },
            { badge: 'HIGHLIGHTS', lines: [ 'Memorable visual theme', 'Fast modern frontend', 'Open source on GitHub' ] }
        ]
    }
}

function getThemeAndSlide(key)
{
    const match = key.replace('.ktx', '').match(/^(.*?)-(\d+)$/)
    const base = match ? match[1] : key.replace('.ktx', '')
    const slideIndex = match ? Math.max(0, parseInt(match[2], 10) - 1) : 0
    const theme = THEMES[base]
    if(!theme)
        return null
    return { theme, slide: theme.slides[slideIndex % theme.slides.length], slideNumber: slideIndex + 1, totalSlides: theme.slides.length }
}

function drawRoundedRect(ctx, x, y, w, h, r)
{
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.lineTo(x + w - r, y)
    ctx.quadraticCurveTo(x + w, y, x + w, y + r)
    ctx.lineTo(x + w, y + h - r)
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
    ctx.lineTo(x + r, y + h)
    ctx.quadraticCurveTo(x, y + h, x, y + h - r)
    ctx.lineTo(x, y + r)
    ctx.quadraticCurveTo(x, y, x + r, y)
    ctx.closePath()
}

function drawTopicGraphic(ctx, kind, accent, accent2, x, y, w, h, slide)
{
    // Right-hand stylized visual panel
    drawRoundedRect(ctx, x, y, w, h, 18)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)'
    ctx.fill()
    ctx.lineWidth = 2
    ctx.strokeStyle = `${accent}55`
    ctx.stroke()

    // Header bar dots
    const dotColors = [ '#fb7185', '#fbbf24', '#34d399' ]
    dotColors.forEach((c, i) =>
    {
        ctx.beginPath()
        ctx.arc(x + 24 + i * 18, y + 24, 5, 0, Math.PI * 2)
        ctx.fillStyle = c
        ctx.fill()
    })

    // Badge
    ctx.font = '700 13px "Arial", sans-serif'
    ctx.fillStyle = accent
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    ctx.fillText(slide.badge, x + w - 20, y + 24)

    // Divider
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'
    ctx.beginPath()
    ctx.moveTo(x + 16, y + 46)
    ctx.lineTo(x + w - 16, y + 46)
    ctx.stroke()

    // Content lines
    ctx.textAlign = 'left'
    ctx.font = '600 18px "Consolas", "Courier New", monospace'
    const startY = y + 84
    const stepY = 42
    slide.lines.forEach((line, idx) =>
    {
        const ly = startY + idx * stepY
        // Subtle row highlight
        drawRoundedRect(ctx, x + 20, ly - 17, w - 40, 32, 8)
        ctx.fillStyle = idx === 0 ? `${accent}22` : 'rgba(255,255,255,0.04)'
        ctx.fill()

        ctx.fillStyle = idx === 0 ? '#ffffff' : 'rgba(255,255,255,0.86)'
        ctx.fillText(line, x + 32, ly)
    })

    // Decorative topic vector accent at bottom
    const barY = y + h - 38
    if(kind === 'graph')
    {
        const cx = x + w * 0.5
        const nodes = [ [ cx - 90, barY ], [ cx - 30, barY - 12 ], [ cx + 30, barY + 6 ], [ cx + 90, barY - 8 ] ]
        ctx.strokeStyle = `${accent}88`
        ctx.lineWidth = 2
        ctx.beginPath()
        nodes.forEach(([ nx, ny ], i) => (i === 0 ? ctx.moveTo(nx, ny) : ctx.lineTo(nx, ny)))
        ctx.stroke()
        nodes.forEach(([ nx, ny ], i) =>
        {
            ctx.beginPath()
            ctx.arc(nx, ny, 7, 0, Math.PI * 2)
            ctx.fillStyle = i % 2 === 0 ? accent : accent2
            ctx.fill()
        })
    }
    else if(kind === 'map')
    {
        ctx.strokeStyle = accent
        ctx.lineWidth = 3
        ctx.setLineDash([ 8, 6 ])
        ctx.beginPath()
        ctx.moveTo(x + 36, barY)
        ctx.quadraticCurveTo(x + w * 0.5, barY - 26, x + w - 36, barY)
        ctx.stroke()
        ctx.setLineDash([])
        ;[ x + 36, x + w * 0.5, x + w - 36 ].forEach((px, i) =>
        {
            ctx.beginPath()
            ctx.arc(px, i === 1 ? barY - 13 : barY, 7, 0, Math.PI * 2)
            ctx.fillStyle = i === 1 ? accent2 : accent
            ctx.fill()
        })
    }
    else if(kind === 'rflix')
    {
        const tileW = 58
        for(let i = 0; i < 4; i++)
        {
            drawRoundedRect(ctx, x + 24 + i * (tileW + 12), barY - 16, tileW, 30, 6)
            ctx.fillStyle = i === 0 ? accent : 'rgba(255,255,255,0.12)'
            ctx.fill()
        }
    }
    else
    {
        // Progress / metric bars
        const widths = [ 0.72, 0.52, 0.85, 0.4 ]
        widths.forEach((ratio, i) =>
        {
            drawRoundedRect(ctx, x + 24, barY - 14 + i * 7, (w - 48) * ratio, 4, 2)
            ctx.fillStyle = i % 2 === 0 ? accent : accent2
            ctx.fill()
        })
    }
}

export function createProjectPreviewTexture(key, width = 960, height = 540)
{
    const info = getThemeAndSlide(key)
    if(!info)
        return null

    const { theme, slide, slideNumber, totalSlides } = info
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, width, height)
    bg.addColorStop(0, theme.bg1)
    bg.addColorStop(1, theme.bg2)
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, width, height)

    // Soft glow orbs
    const glow1 = ctx.createRadialGradient(width * 0.2, height * 0.2, 10, width * 0.2, height * 0.2, 320)
    glow1.addColorStop(0, `${theme.accent}33`)
    glow1.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = glow1
    ctx.fillRect(0, 0, width, height)

    const glow2 = ctx.createRadialGradient(width * 0.85, height * 0.8, 10, width * 0.85, height * 0.8, 300)
    glow2.addColorStop(0, `${theme.accent2}2b`)
    glow2.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = glow2
    ctx.fillRect(0, 0, width, height)

    // Subtle dot grid
    ctx.fillStyle = 'rgba(255,255,255,0.06)'
    for(let gx = 32; gx < width; gx += 40)
    {
        for(let gy = 32; gy < height; gy += 40)
        {
            ctx.fillRect(gx, gy, 2, 2)
        }
    }

    // Accent bar
    drawRoundedRect(ctx, 52, 58, 56, 6, 3)
    ctx.fillStyle = theme.accent
    ctx.fill()

    // Slide counter
    ctx.font = '700 14px "Arial", sans-serif'
    ctx.fillStyle = 'rgba(255,255,255,0.6)'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(`0${slideNumber} / 0${totalSlides}`, 124, 61)

    // Project Title (wrapped cleanly if long)
    ctx.fillStyle = '#ffffff'
    ctx.font = '800 44px "Arial", sans-serif'
    const words = theme.project.split(' ')
    let line = ''
    let ty = 128
    const maxTitleW = 410
    for(const word of words)
    {
        const test = line ? `${line} ${word}` : word
        if(ctx.measureText(test).width > maxTitleW && line)
        {
            ctx.fillText(line, 52, ty)
            line = word
            ty += 52
        }
        else
        {
            line = test
        }
    }
    if(line)
    {
        ctx.fillText(line, 52, ty)
        ty += 48
    }

    // Tagline
    ctx.font = '500 20px "Arial", sans-serif'
    ctx.fillStyle = 'rgba(255,255,255,0.78)'
    ctx.fillText(theme.tagline, 52, ty + 8, maxTitleW)

    // Tech tags
    let tx = 52
    const tagY = ty + 52
    ctx.font = '700 14px "Arial", sans-serif'
    for(const tag of theme.tags)
    {
        const tw = ctx.measureText(tag).width + 26
        drawRoundedRect(ctx, tx, tagY, tw, 30, 15)
        ctx.fillStyle = `${theme.accent}24`
        ctx.fill()
        ctx.lineWidth = 1.5
        ctx.strokeStyle = `${theme.accent}77`
        ctx.stroke()

        ctx.fillStyle = '#ffffff'
        ctx.textAlign = 'center'
        ctx.fillText(tag, tx + tw * 0.5, tagY + 15.5)
        tx += tw + 10
    }

    // Right topic visual panel
    drawTopicGraphic(ctx, theme.kind, theme.accent, theme.accent2, 488, 74, 420, 356, slide)

    // Bottom repo bar
    ctx.textAlign = 'left'
    ctx.font = '600 15px "Consolas", "Courier New", monospace'
    ctx.fillStyle = 'rgba(255,255,255,0.55)'
    ctx.fillText(theme.repo, 52, height - 42)

    ctx.textAlign = 'right'
    ctx.fillStyle = theme.accent
    ctx.font = '700 14px "Arial", sans-serif'
    ctx.fillText('RUCHITA MAARAN', width - 52, height - 42)

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.flipY = false
    tex.magFilter = THREE.LinearFilter
    tex.minFilter = THREE.LinearFilter
    tex.generateMipmaps = false
    tex.needsUpdate = true
    return tex
}
