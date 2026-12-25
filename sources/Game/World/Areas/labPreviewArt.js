import * as THREE from 'three/webgpu'

function makeBg(ctx, w, h, c1, c2, glow1, glow2)
{
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, c1)
    g.addColorStop(1, c2)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)

    const r1 = ctx.createRadialGradient(w * 0.25, h * 0.25, 0, w * 0.25, h * 0.25, w * 0.55)
    r1.addColorStop(0, glow1)
    r1.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = r1
    ctx.fillRect(0, 0, w, h)

    const r2 = ctx.createRadialGradient(w * 0.78, h * 0.75, 0, w * 0.78, h * 0.75, w * 0.5)
    r2.addColorStop(0, glow2)
    r2.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = r2
    ctx.fillRect(0, 0, w, h)

    // Subtle geometric dot field
    ctx.fillStyle = 'rgba(255,255,255,0.06)'
    const step = w * 0.05
    for(let x = step; x < w; x += step)
        for(let y = step; y < h; y += step)
            ctx.fillRect(x, y, w * 0.003, w * 0.003)
}

function roundRect(ctx, x, y, w, h, r)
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

function drawVoice(ctx, w, h)
{
    makeBg(ctx, w, h, '#0b0820', '#1b1140', 'rgba(168,85,247,0.35)', 'rgba(56,189,248,0.28)')
    const cx = w * 0.5, cy = h * 0.5
    // Soundwave rings
    for(let i = 1; i <= 4; i++)
    {
        ctx.beginPath()
        ctx.arc(cx, cy, h * (0.14 + i * 0.09), 0, Math.PI * 2)
        ctx.strokeStyle = i % 2 === 0 ? `rgba(56,189,248,${0.48 - i * 0.09})` : `rgba(192,132,252,${0.5 - i * 0.09})`
        ctx.lineWidth = w * 0.006
        ctx.stroke()
    }
    // Equalizer bars across center
    const bars = 21
    const bw = w * 0.018
    const gap = w * 0.012
    const startX = cx - ((bars - 1) * (bw + gap)) * 0.5
    for(let i = 0; i < bars; i++)
    {
        const dist = Math.abs(i - (bars - 1) * 0.5) / ((bars - 1) * 0.5)
        const bh = h * (0.08 + (1 - dist) * (0.28 + Math.sin(i * 1.4) * 0.14))
        const grad = ctx.createLinearGradient(0, cy - bh * 0.5, 0, cy + bh * 0.5)
        grad.addColorStop(0, '#c084fc')
        grad.addColorStop(1, '#38bdf8')
        ctx.fillStyle = grad
        roundRect(ctx, startX + i * (bw + gap) - bw * 0.5, cy - bh * 0.5, bw, bh, bw * 0.5)
        ctx.fill()
    }
    // Central mic orb
    ctx.beginPath()
    ctx.arc(cx, cy, h * 0.11, 0, Math.PI * 2)
    ctx.fillStyle = '#0f0a2a'
    ctx.fill()
    ctx.lineWidth = w * 0.005
    ctx.strokeStyle = '#ffffff'
    ctx.stroke()
    ctx.fillStyle = '#ffffff'
    roundRect(ctx, cx - h * 0.028, cy - h * 0.052, h * 0.056, h * 0.082, h * 0.028)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(cx, cy + h * 0.012, h * 0.048, 0, Math.PI)
    ctx.stroke()
}

function drawAutoRun(ctx, w, h)
{
    makeBg(ctx, w, h, '#081b21', '#0e333a', 'rgba(45,212,191,0.34)', 'rgba(56,189,248,0.22)')
    const cx = w * 0.5, cy = h * 0.5
    // Outer orbit ring
    ctx.lineWidth = w * 0.008
    ctx.strokeStyle = 'rgba(45,212,191,0.3)'
    ctx.beginPath()
    ctx.arc(cx, cy, h * 0.36, 0, Math.PI * 2)
    ctx.stroke()
    // Active arc
    ctx.strokeStyle = '#2dd4bf'
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.arc(cx, cy, h * 0.36, -Math.PI * 0.5, Math.PI * 0.85)
    ctx.stroke()
    // Clock ticks
    for(let i = 0; i < 12; i++)
    {
        const a = (i / 12) * Math.PI * 2
        ctx.beginPath()
        ctx.moveTo(cx + Math.cos(a) * h * 0.27, cy + Math.sin(a) * h * 0.27)
        ctx.lineTo(cx + Math.cos(a) * h * 0.31, cy + Math.sin(a) * h * 0.31)
        ctx.strokeStyle = i % 3 === 0 ? '#ffffff' : 'rgba(255,255,255,0.4)'
        ctx.lineWidth = i % 3 === 0 ? w * 0.006 : w * 0.003
        ctx.stroke()
    }
    // Clock hands + play arrow tip
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = w * 0.01
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(cx, cy - h * 0.19)
    ctx.moveTo(cx, cy)
    ctx.lineTo(cx + h * 0.14, cy + h * 0.06)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(cx, cy, h * 0.032, 0, Math.PI * 2)
    ctx.fillStyle = '#38bdf8'
    ctx.fill()
    // Orbiting planet dot
    const ax = cx + Math.cos(Math.PI * 0.85) * h * 0.36
    const ay = cy + Math.sin(Math.PI * 0.85) * h * 0.36
    ctx.beginPath()
    ctx.arc(ax, ay, h * 0.04, 0, Math.PI * 2)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
}

function drawMemory(ctx, w, h)
{
    makeBg(ctx, w, h, '#140c2b', '#26144a', 'rgba(192,132,252,0.34)', 'rgba(244,114,182,0.28)')
    const cx = w * 0.5, cy = h * 0.5
    // Layered glowing hex rings
    const drawHex = (r, color, lw) =>
    {
        ctx.beginPath()
        for(let i = 0; i < 6; i++)
        {
            const a = (Math.PI / 3) * i - Math.PI / 6
            const px = cx + Math.cos(a) * r
            const py = cy + Math.sin(a) * r
            i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
        }
        ctx.closePath()
        ctx.strokeStyle = color
        ctx.lineWidth = lw
        ctx.stroke()
    }
    drawHex(h * 0.38, 'rgba(192,132,252,0.28)', w * 0.005)
    drawHex(h * 0.27, 'rgba(244,114,182,0.55)', w * 0.007)
    drawHex(h * 0.16, '#ffffff', w * 0.007)
    // Spokes + nodes
    for(let i = 0; i < 6; i++)
    {
        const a = (Math.PI / 3) * i - Math.PI / 6
        ctx.beginPath()
        ctx.moveTo(cx + Math.cos(a) * h * 0.16, cy + Math.sin(a) * h * 0.16)
        ctx.lineTo(cx + Math.cos(a) * h * 0.38, cy + Math.sin(a) * h * 0.38)
        ctx.strokeStyle = 'rgba(255,255,255,0.25)'
        ctx.lineWidth = w * 0.003
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(cx + Math.cos(a) * h * 0.38, cy + Math.sin(a) * h * 0.38, h * 0.036, 0, Math.PI * 2)
        ctx.fillStyle = i % 2 === 0 ? '#c084fc' : '#f472b6'
        ctx.fill()
    }
    // Center core
    const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, h * 0.12)
    cg.addColorStop(0, '#f472b6')
    cg.addColorStop(1, '#7c3aed')
    ctx.beginPath()
    ctx.arc(cx, cy, h * 0.095, 0, Math.PI * 2)
    ctx.fillStyle = cg
    ctx.fill()
}

function drawResearch(ctx, w, h)
{
    makeBg(ctx, w, h, '#0b1429', '#16284f', 'rgba(96,165,250,0.34)', 'rgba(129,140,248,0.3)')
    const cx = w * 0.5, cy = h * 0.5
    const pts = [
        [ 0.22, 0.30 ], [ 0.36, 0.68 ], [ 0.50, 0.24 ],
        [ 0.68, 0.32 ], [ 0.78, 0.66 ], [ 0.52, 0.74 ], [ 0.28, 0.52 ]
    ].map(([ x, y ]) => [ x * w, y * h ])

    // Connections
    ctx.strokeStyle = 'rgba(96,165,250,0.4)'
    ctx.lineWidth = w * 0.0035
    pts.forEach((p, i) =>
    {
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(p[0], p[1])
        ctx.stroke()
        const next = pts[(i + 1) % pts.length]
        ctx.beginPath()
        ctx.moveTo(p[0], p[1])
        ctx.lineTo(next[0], next[1])
        ctx.stroke()
    })
    // Satellite nodes
    pts.forEach(([ x, y ], i) =>
    {
        ctx.beginPath()
        ctx.arc(x, y, h * (i % 2 === 0 ? 0.042 : 0.03), 0, Math.PI * 2)
        ctx.fillStyle = i % 2 === 0 ? '#60a5fa' : '#a78bfa'
        ctx.fill()
    })
    // Central magnifying glass
    ctx.beginPath()
    ctx.arc(cx, cy - h * 0.02, h * 0.14, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(15,23,42,0.85)'
    ctx.fill()
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = w * 0.012
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(cx + h * 0.1, cy + h * 0.08)
    ctx.lineTo(cx + h * 0.22, cy + h * 0.2)
    ctx.lineCap = 'round'
    ctx.stroke()
}

function drawAcademic(ctx, w, h)
{
    makeBg(ctx, w, h, '#101828', '#1d2d4a', 'rgba(251,191,36,0.28)', 'rgba(96,165,250,0.25)')
    const cx = w * 0.5, cy = h * 0.5
    // Stacked paper sheets
    for(let i = 2; i >= 0; i--)
    {
        ctx.save()
        ctx.translate(cx + (i - 1) * w * 0.04, cy + (i - 1) * h * 0.03)
        ctx.rotate((i - 1) * 0.09)
        roundRect(ctx, -w * 0.13, -h * 0.28, w * 0.26, h * 0.56, h * 0.03)
        ctx.fillStyle = i === 0 ? '#1e293b' : i === 1 ? '#334155' : 'rgba(255,255,255,0.12)'
        ctx.fill()
        ctx.strokeStyle = i === 0 ? '#fbbf24' : 'rgba(255,255,255,0.22)'
        ctx.lineWidth = w * 0.004
        ctx.stroke()
        if(i === 0)
        {
            // Abstract paragraph bars (no real words)
            ctx.fillStyle = '#fbbf24'
            roundRect(ctx, -w * 0.09, -h * 0.2, w * 0.12, h * 0.04, h * 0.015)
            ctx.fill()
            ctx.fillStyle = 'rgba(255,255,255,0.4)'
            for(let l = 0; l < 5; l++)
            {
                const lw = l % 2 === 0 ? w * 0.18 : w * 0.14
                roundRect(ctx, -w * 0.09, -h * 0.1 + l * h * 0.065, lw, h * 0.025, h * 0.01)
                ctx.fill()
            }
        }
        ctx.restore()
    }
}

function drawResume(ctx, w, h)
{
    makeBg(ctx, w, h, '#0d1a26', '#163247', 'rgba(56,189,248,0.34)', 'rgba(52,211,153,0.28)')
    const cx = w * 0.5, cy = h * 0.5
    // Profile card
    roundRect(ctx, cx - w * 0.24, cy - h * 0.3, w * 0.48, h * 0.6, h * 0.045)
    ctx.fillStyle = 'rgba(0,0,0,0.35)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(56,189,248,0.6)'
    ctx.lineWidth = w * 0.005
    ctx.stroke()
    // Avatar silhouette
    ctx.beginPath()
    ctx.arc(cx - w * 0.11, cy - h * 0.08, h * 0.085, 0, Math.PI * 2)
    ctx.fillStyle = '#38bdf8'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(cx - w * 0.11, cy + h * 0.16, h * 0.125, Math.PI * 1.1, Math.PI * 1.9)
    ctx.fillStyle = '#34d399'
    ctx.fill()
    // Abstract skill bars
    const ratios = [ 0.9, 0.72, 0.84, 0.6 ]
    ratios.forEach((r, i) =>
    {
        const by = cy - h * 0.16 + i * h * 0.095
        roundRect(ctx, cx - w * 0.01, by, w * 0.19, h * 0.04, h * 0.02)
        ctx.fillStyle = 'rgba(255,255,255,0.1)'
        ctx.fill()
        roundRect(ctx, cx - w * 0.01, by, w * 0.19 * r, h * 0.04, h * 0.02)
        ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#34d399'
        ctx.fill()
    })
}

function drawMeetingNotes(ctx, w, h)
{
    makeBg(ctx, w, h, '#1e1021', '#381632', 'rgba(244,114,182,0.32)', 'rgba(251,146,60,0.28)')
    const cy = h * 0.5
    // Audio wave on left
    for(let i = 0; i < 10; i++)
    {
        const bh = h * (0.1 + Math.abs(Math.sin(i * 0.9)) * 0.34)
        roundRect(ctx, w * 0.14 + i * w * 0.028, cy - bh * 0.5, w * 0.016, bh, w * 0.008)
        ctx.fillStyle = '#f472b6'
        ctx.fill()
    }
    // Arrow
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = w * 0.007
    ctx.beginPath()
    ctx.moveTo(w * 0.46, cy)
    ctx.lineTo(w * 0.53, cy)
    ctx.lineTo(w * 0.505, cy - h * 0.04)
    ctx.moveTo(w * 0.53, cy)
    ctx.lineTo(w * 0.505, cy + h * 0.04)
    ctx.stroke()
    // Structured note card on right
    roundRect(ctx, w * 0.58, cy - h * 0.28, w * 0.28, h * 0.56, h * 0.04)
    ctx.fillStyle = 'rgba(0,0,0,0.38)'
    ctx.fill()
    ctx.strokeStyle = '#fb923c'
    ctx.lineWidth = w * 0.005
    ctx.stroke()
    for(let i = 0; i < 4; i++)
    {
        const ly = cy - h * 0.16 + i * h * 0.11
        ctx.beginPath()
        ctx.arc(w * 0.63, ly + h * 0.015, h * 0.018, 0, Math.PI * 2)
        ctx.fillStyle = i === 0 ? '#fb923c' : '#f472b6'
        ctx.fill()
        roundRect(ctx, w * 0.665, ly, w * (i % 2 === 0 ? 0.15 : 0.11), h * 0.032, h * 0.016)
        ctx.fillStyle = 'rgba(255,255,255,0.65)'
        ctx.fill()
    }
}

function drawLegal(ctx, w, h)
{
    makeBg(ctx, w, h, '#19140e', '#332616', 'rgba(245,158,11,0.32)', 'rgba(251,191,36,0.2)')
    const cx = w * 0.5, cy = h * 0.52
    ctx.strokeStyle = '#fbbf24'
    ctx.lineWidth = w * 0.009
    ctx.lineCap = 'round'
    // Balance scale pillar & base
    ctx.beginPath()
    ctx.moveTo(cx, cy - h * 0.26)
    ctx.lineTo(cx, cy + h * 0.24)
    ctx.moveTo(cx - w * 0.12, cy + h * 0.24)
    ctx.lineTo(cx + w * 0.12, cy + h * 0.24)
    // Crossbar
    ctx.moveTo(cx - w * 0.22, cy - h * 0.16)
    ctx.lineTo(cx + w * 0.22, cy - h * 0.16)
    ctx.stroke()
    // Pans
    ;[ -1, 1 ].forEach((side) =>
    {
        const px = cx + side * w * 0.22
        const py = cy + h * (side < 0 ? 0.03 : 0.07)
        ctx.lineWidth = w * 0.004
        ctx.beginPath()
        ctx.moveTo(px, cy - h * 0.16)
        ctx.lineTo(px - w * 0.06, py)
        ctx.moveTo(px, cy - h * 0.16)
        ctx.lineTo(px + w * 0.06, py)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(px, py, w * 0.065, 0, Math.PI)
        ctx.fillStyle = 'rgba(251,191,36,0.35)'
        ctx.fill()
        ctx.stroke()
    })
    ctx.beginPath()
    ctx.arc(cx, cy - h * 0.26, h * 0.04, 0, Math.PI * 2)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
}

function drawMedical(ctx, w, h)
{
    makeBg(ctx, w, h, '#0b1c22', '#12313b', 'rgba(251,113,133,0.32)', 'rgba(45,212,191,0.3)')
    const cx = w * 0.5, cy = h * 0.5
    // Soft medical cross
    ctx.fillStyle = 'rgba(45,212,191,0.16)'
    roundRect(ctx, cx - h * 0.08, cy - h * 0.28, h * 0.16, h * 0.56, h * 0.03)
    ctx.fill()
    roundRect(ctx, cx - h * 0.28, cy - h * 0.08, h * 0.56, h * 0.16, h * 0.03)
    ctx.fill()
    // Glowing ECG pulse line
    ctx.strokeStyle = '#fb7185'
    ctx.lineWidth = w * 0.01
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(w * 0.1, cy)
    ctx.lineTo(w * 0.3, cy)
    ctx.lineTo(w * 0.36, cy - h * 0.16)
    ctx.lineTo(w * 0.43, cy + h * 0.22)
    ctx.lineTo(w * 0.52, cy - h * 0.28)
    ctx.lineTo(w * 0.59, cy + h * 0.14)
    ctx.lineTo(w * 0.66, cy)
    ctx.lineTo(w * 0.9, cy)
    ctx.stroke()
}

function drawEarnings(ctx, w, h)
{
    makeBg(ctx, w, h, '#071b16', '#0d2e26', 'rgba(16,185,129,0.32)', 'rgba(56,189,248,0.22)')
    // Candlesticks
    const data = [ [ 0.72, 0.58 ], [ 0.64, 0.48 ], [ 0.68, 0.54 ], [ 0.52, 0.38 ], [ 0.58, 0.44 ], [ 0.40, 0.26 ], [ 0.46, 0.30 ], [ 0.32, 0.18 ] ]
    const step = (w * 0.72) / (data.length - 1)
    data.forEach(([ low, high ], i) =>
    {
        const x = w * 0.14 + i * step
        const up = i % 3 !== 2
        ctx.strokeStyle = up ? '#34d399' : '#fb7185'
        ctx.lineWidth = w * 0.004
        ctx.beginPath()
        ctx.moveTo(x, high * h - h * 0.05)
        ctx.lineTo(x, low * h + h * 0.05)
        ctx.stroke()
        ctx.fillStyle = up ? '#10b981' : '#f43f5e'
        roundRect(ctx, x - w * 0.022, high * h, w * 0.044, (low - high) * h, w * 0.008)
        ctx.fill()
    })
    // Trend line
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = w * 0.007
    ctx.beginPath()
    data.forEach(([ low, high ], i) =>
    {
        const x = w * 0.14 + i * step
        const y = ((low + high) * 0.5) * h - h * 0.04
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    })
    ctx.stroke()
}

function drawCodeReview(ctx, w, h)
{
    makeBg(ctx, w, h, '#0f0e21', '#1c183b', 'rgba(129,140,248,0.34)', 'rgba(52,211,153,0.24)')
    const cx = w * 0.5, cy = h * 0.5
    // Abstract code diff lines
    const colors = [ '#818cf8', '#34d399', '#fb7185', '#34d399', '#60a5fa' ]
    const widths = [ 0.34, 0.44, 0.28, 0.40, 0.24 ]
    widths.forEach((rw, i) =>
    {
        const y = cy - h * 0.22 + i * h * 0.1
        roundRect(ctx, w * 0.24, y, w * rw, h * 0.042, h * 0.02)
        ctx.fillStyle = colors[i] + '66'
        ctx.fill()
        roundRect(ctx, w * 0.24, y, w * 0.02, h * 0.042, h * 0.01)
        ctx.fillStyle = colors[i]
        ctx.fill()
    })
    // Glowing angled brackets < />
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = w * 0.014
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(w * 0.18, cy - h * 0.14)
    ctx.lineTo(w * 0.10, cy)
    ctx.lineTo(w * 0.18, cy + h * 0.14)
    ctx.moveTo(w * 0.82, cy - h * 0.14)
    ctx.lineTo(w * 0.90, cy)
    ctx.lineTo(w * 0.82, cy + h * 0.14)
    ctx.stroke()
}

function drawImageCaption(ctx, w, h)
{
    makeBg(ctx, w, h, '#1a1230', '#311a47', 'rgba(251,146,60,0.34)', 'rgba(236,72,153,0.3)')
    const cx = w * 0.5, cy = h * 0.5
    // Stylized photo frame with mountains + sun
    const fw = w * 0.52, fh = h * 0.62
    roundRect(ctx, cx - fw * 0.5, cy - fh * 0.5, fw, fh, h * 0.045)
    const sky = ctx.createLinearGradient(0, cy - fh * 0.5, 0, cy + fh * 0.5)
    sky.addColorStop(0, '#f472b6')
    sky.addColorStop(0.55, '#fb923c')
    sky.addColorStop(1, '#312e81')
    ctx.fillStyle = sky
    ctx.fill()
    ctx.save()
    ctx.clip()
    // Sun
    ctx.beginPath()
    ctx.arc(cx + fw * 0.18, cy - fh * 0.14, fh * 0.14, 0, Math.PI * 2)
    ctx.fillStyle = '#fef08a'
    ctx.fill()
    // Mountains
    ctx.fillStyle = '#1e1b4b'
    ctx.beginPath()
    ctx.moveTo(cx - fw * 0.55, cy + fh * 0.55)
    ctx.lineTo(cx - fw * 0.18, cy + fh * 0.02)
    ctx.lineTo(cx + fw * 0.12, cy + fh * 0.55)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#0f172a'
    ctx.beginPath()
    ctx.moveTo(cx - fw * 0.12, cy + fh * 0.55)
    ctx.lineTo(cx + fw * 0.24, cy + fh * 0.08)
    ctx.lineTo(cx + fw * 0.55, cy + fh * 0.55)
    ctx.closePath()
    ctx.fill()
    ctx.restore()
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'
    ctx.lineWidth = w * 0.006
    roundRect(ctx, cx - fw * 0.5, cy - fh * 0.5, fw, fh, h * 0.045)
    ctx.stroke()
}

function drawTutor(ctx, w, h)
{
    makeBg(ctx, w, h, '#0e132b', '#22184a', 'rgba(250,204,21,0.34)', 'rgba(129,140,248,0.34)')
    const cx = w * 0.5, cy = h * 0.46
    // Orbiting rings
    ctx.strokeStyle = 'rgba(129,140,248,0.45)'
    ctx.lineWidth = w * 0.005
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(-0.35)
    ctx.beginPath()
    ctx.ellipse(0, 0, h * 0.42, h * 0.14, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.rotate(0.7)
    ctx.beginPath()
    ctx.ellipse(0, 0, h * 0.42, h * 0.14, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.restore()
    // Glowing lightbulb
    const g = ctx.createRadialGradient(cx, cy, h * 0.02, cx, cy, h * 0.22)
    g.addColorStop(0, '#fef08a')
    g.addColorStop(1, '#f59e0b')
    ctx.beginPath()
    ctx.arc(cx, cy, h * 0.16, 0, Math.PI * 2)
    ctx.fillStyle = g
    ctx.fill()
    // Bulb base
    roundRect(ctx, cx - h * 0.075, cy + h * 0.14, h * 0.15, h * 0.08, h * 0.025)
    ctx.fillStyle = '#cbd5e1'
    ctx.fill()
    roundRect(ctx, cx - h * 0.055, cy + h * 0.24, h * 0.11, h * 0.035, h * 0.017)
    ctx.fillStyle = '#94a3b8'
    ctx.fill()
    // Rays
    for(let i = 0; i < 8; i++)
    {
        const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5
        if(a > Math.PI * 0.25 && a < Math.PI * 0.75) continue
        ctx.beginPath()
        ctx.moveTo(cx + Math.cos(a) * h * 0.22, cy + Math.sin(a) * h * 0.22)
        ctx.lineTo(cx + Math.cos(a) * h * 0.28, cy + Math.sin(a) * h * 0.28)
        ctx.strokeStyle = '#fde047'
        ctx.lineWidth = w * 0.008
        ctx.lineCap = 'round'
        ctx.stroke()
    }
}

const ART_MAP = {
    'black-hole': drawVoice,
    'infinite-world': drawAutoRun,
    'my-room-in-3d': drawMemory,
    'particles-system': drawResearch,
    'stylized-low-poly': drawAcademic,
    'holographic-terrain': drawResume,
    'woodkid-volcano-robot': drawMeetingNotes,
    'bounce-friday': drawLegal,
    'vfx-flames': drawMedical,
    'vfx-tornado': drawEarnings,
    'doom-portal': drawCodeReview,
    'organic-sphere': drawImageCaption,
    'attractors': drawTutor,
}

export function createLabPreviewTexture(key, width = 960, height = 540)
{
    const base = key.replace(/-mini\.ktx$|\.ktx$/, '')
    const drawer = ART_MAP[base]
    if(!drawer)
        return null

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    drawer(ctx, width, height)

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.flipY = false
    tex.magFilter = THREE.LinearFilter
    tex.minFilter = THREE.LinearFilter
    tex.generateMipmaps = false
    tex.needsUpdate = true
    return tex
}
