import * as THREE from 'three/webgpu'

/**
 * Generates centered, bold, beveled 3D extruded geometries for uppercase letters
 * in a clean geometric sans-serif style matching the landing area blocks.
 */
const LETTER_GRIDS = {
    R: [
        '#### ',
        '#   #',
        '#   #',
        '#### ',
        '#  # ',
        '#   #',
        '#   #',
    ],
    U: [
        '#   #',
        '#   #',
        '#   #',
        '#   #',
        '#   #',
        '#   #',
        ' ### ',
    ],
    C: [
        ' ####',
        '#    ',
        '#    ',
        '#    ',
        '#    ',
        '#    ',
        ' ####',
    ],
    H: [
        '#   #',
        '#   #',
        '#   #',
        '#####',
        '#   #',
        '#   #',
        '#   #',
    ],
    I: [
        '#####',
        '  #  ',
        '  #  ',
        '  #  ',
        '  #  ',
        '  #  ',
        '#####',
    ],
    T: [
        '#####',
        '  #  ',
        '  #  ',
        '  #  ',
        '  #  ',
        '  #  ',
        '  #  ',
    ],
    A: [
        ' ### ',
        '#   #',
        '#   #',
        '#####',
        '#   #',
        '#   #',
        '#   #',
    ],
    M: [
        '#   #',
        '## ##',
        '# # #',
        '# # #',
        '#   #',
        '#   #',
        '#   #',
    ],
    N: [
        '#   #',
        '##  #',
        '# # #',
        '#  ##',
        '#   #',
        '#   #',
        '#   #',
    ],
}

/**
 * Vector smooth outlines using THREE.Shape + ExtrudeGeometry for crisp rounded letters.
 */
function buildShapeGeometry(char, height = 1.65, depth = 0.55) {
    const t = 0.28 // stroke thickness in normalized units (height = 1)
    const shapes = []

    const rect = (x, y, w, h) => {
        const s = new THREE.Shape()
        s.moveTo(x, y)
        s.lineTo(x + w, y)
        s.lineTo(x + w, y + h)
        s.lineTo(x, y + h)
        s.closePath()
        return s
    }

    const quad = (p1, p2, p3, p4) => {
        const s = new THREE.Shape()
        s.moveTo(p1[0], p1[1])
        s.lineTo(p2[0], p2[1])
        s.lineTo(p3[0], p3[1])
        s.lineTo(p4[0], p4[1])
        s.closePath()
        return s
    }

    switch (char) {
        case 'R': {
            const s = new THREE.Shape()
            s.moveTo(0, 0)
            s.lineTo(t, 0)
            s.lineTo(t, 0.42)
            s.lineTo(0.42, 0.42)
            s.lineTo(0.62, 0)
            s.lineTo(0.88, 0)
            s.lineTo(0.65, 0.46)
            s.lineTo(0.76, 0.56)
            s.lineTo(0.84, 0.72)
            s.lineTo(0.82, 0.86)
            s.lineTo(0.68, 0.97)
            s.lineTo(0.48, 1.0)
            s.lineTo(0, 1.0)
            s.closePath()
            const hole = new THREE.Path()
            hole.moveTo(t, 0.62)
            hole.lineTo(0.46, 0.62)
            hole.lineTo(0.57, 0.69)
            hole.lineTo(0.57, 0.77)
            hole.lineTo(0.46, 0.82)
            hole.lineTo(t, 0.82)
            hole.closePath()
            s.holes.push(hole)
            shapes.push(s)
            break
        }
        case 'U': {
            const s = new THREE.Shape()
            s.moveTo(0, 1)
            s.lineTo(t, 1)
            s.lineTo(t, 0.34)
            s.lineTo(0.35, 0.24)
            s.lineTo(0.45, 0.24)
            s.lineTo(0.52, 0.34)
            s.lineTo(0.52, 1)
            s.lineTo(0.8, 1)
            s.lineTo(0.8, 0.28)
            s.lineTo(0.68, 0.08)
            s.lineTo(0.48, 0)
            s.lineTo(0.32, 0)
            s.lineTo(0.12, 0.08)
            s.lineTo(0, 0.28)
            s.closePath()
            shapes.push(s)
            break
        }
        case 'C': {
            const s = new THREE.Shape()
            s.moveTo(0.78, 0.78)
            s.lineTo(0.6, 0.96)
            s.lineTo(0.36, 1.0)
            s.lineTo(0.14, 0.9)
            s.lineTo(0, 0.68)
            s.lineTo(0, 0.32)
            s.lineTo(0.14, 0.1)
            s.lineTo(0.36, 0.0)
            s.lineTo(0.6, 0.04)
            s.lineTo(0.78, 0.22)
            s.lineTo(0.56, 0.34)
            s.lineTo(0.44, 0.24)
            s.lineTo(0.32, 0.26)
            s.lineTo(0.25, 0.38)
            s.lineTo(0.25, 0.62)
            s.lineTo(0.32, 0.74)
            s.lineTo(0.44, 0.76)
            s.lineTo(0.56, 0.66)
            s.closePath()
            shapes.push(s)
            break
        }
        case 'H': {
            const s = new THREE.Shape()
            s.moveTo(0, 0)
            s.lineTo(t, 0)
            s.lineTo(t, 0.38)
            s.lineTo(0.52, 0.38)
            s.lineTo(0.52, 0)
            s.lineTo(0.8, 0)
            s.lineTo(0.8, 1)
            s.lineTo(0.52, 1)
            s.lineTo(0.52, 0.62)
            s.lineTo(t, 0.62)
            s.lineTo(t, 1)
            s.lineTo(0, 1)
            s.closePath()
            shapes.push(s)
            break
        }
        case 'I': {
            const s = rect(0, 0, t, 1)
            shapes.push(s)
            break
        }
        case 'T': {
            const s = new THREE.Shape()
            s.moveTo(0.26, 0)
            s.lineTo(0.54, 0)
            s.lineTo(0.54, 0.76)
            s.lineTo(0.8, 0.76)
            s.lineTo(0.8, 1)
            s.lineTo(0, 1)
            s.lineTo(0, 0.76)
            s.lineTo(0.26, 0.76)
            s.closePath()
            shapes.push(s)
            break
        }
        case 'A': {
            const s = new THREE.Shape()
            s.moveTo(0, 0)
            s.lineTo(0.26, 0)
            s.lineTo(0.32, 0.22)
            s.lineTo(0.54, 0.22)
            s.lineTo(0.6, 0)
            s.lineTo(0.86, 0)
            s.lineTo(0.56, 1)
            s.lineTo(0.3, 1)
            s.closePath()
            const hole = new THREE.Path()
            hole.moveTo(0.36, 0.42)
            hole.lineTo(0.5, 0.42)
            hole.lineTo(0.43, 0.72)
            hole.closePath()
            s.holes.push(hole)
            shapes.push(s)
            break
        }
        case 'M': {
            const s = new THREE.Shape()
            s.moveTo(0, 0)
            s.lineTo(0.22, 0)
            s.lineTo(0.22, 0.56)
            s.lineTo(0.42, 0.2)
            s.lineTo(0.56, 0.2)
            s.lineTo(0.76, 0.56)
            s.lineTo(0.76, 0)
            s.lineTo(0.98, 0)
            s.lineTo(0.98, 1)
            s.lineTo(0.72, 1)
            s.lineTo(0.49, 0.54)
            s.lineTo(0.26, 1)
            s.lineTo(0, 1)
            s.closePath()
            shapes.push(s)
            break
        }
        case 'N': {
            const s = new THREE.Shape()
            s.moveTo(0, 0)
            s.lineTo(0.24, 0)
            s.lineTo(0.24, 0.56)
            s.lineTo(0.58, 0)
            s.lineTo(0.82, 0)
            s.lineTo(0.82, 1)
            s.lineTo(0.58, 1)
            s.lineTo(0.58, 0.44)
            s.lineTo(0.24, 1)
            s.lineTo(0, 1)
            s.closePath()
            shapes.push(s)
            break
        }
        default: {
            const grid = LETTER_GRIDS[char]
            if (!grid) return null
            shapes.push(rect(0, 0, 0.6, 1))
        }
    }

    const geom = new THREE.ExtrudeGeometry(shapes, {
        depth: depth / height,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 2,
        curveSegments: 4,
    })

    geom.scale(height, height, height)
    geom.computeBoundingBox()
    const box = geom.boundingBox
    const center = new THREE.Vector3()
    box.getCenter(center)
    geom.translate(-center.x, -center.y, -center.z)
    geom.computeVertexNormals()
    geom.computeBoundingBox()
    return geom
}

const cache = new Map()

export function getLetterGeometry(char, height = 1.45, depth = 0.48) {
    const key = `${char}_${height}_${depth}`
    if (!cache.has(key)) {
        cache.set(key, buildShapeGeometry(char, height, depth))
    }
    return cache.get(key)
}
