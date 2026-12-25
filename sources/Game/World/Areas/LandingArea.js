import * as THREE from 'three/webgpu'
import { color, float, Fn, instancedArray, mix, normalWorld, positionGeometry, step, texture, uniform, uv, vec2, vec3, vec4 } from 'three/tsl'
import { Inputs } from '../../Inputs/Inputs.js'
import { InteractivePoints } from '../../InteractivePoints.js'
import { Area } from './Area.js'
import gsap from 'gsap'
import { MeshDefaultMaterial } from '../../Materials/MeshDefaultMaterial.js'
import { getLetterGeometry } from './letterGeometries.js'

export class LandingArea extends Area
{
    constructor(model)
    {
        super(model)

        this.localTime = uniform(0)

        this.setLetters()
        this.setKiosk()
        this.setControls()
        this.setBonfire()
        this.setAchievement()
    }

    setLetters()
    {
        const references = this.references.items.get('letters')

        // Group original references into the two original rows (BRUNO vs SIMON)
        // by inspecting their positions & quaternions directly from the .glb
        const originals = []
        let minY = Infinity
        let maxHeight = 0

        for(const reference of references)
        {
            const physical = reference.userData.object.physical
            const pos = reference.position.clone()
            const quat = reference.quaternion.clone()
            const box = new THREE.Box3().setFromObject(reference)
            const size = new THREE.Vector3()
            box.getSize(size)

            if(isFinite(box.min.y))
                minY = Math.min(minY, box.min.y)
            if(size.y > maxHeight)
                maxHeight = size.y

            originals.push({ name: reference.name, pos, quat, size })

            // Hide original BRUNO SIMON letters and disable their physics
            reference.visible = false
            physical.body.setEnabled(false)
            physical.body.setTranslation({ x: pos.x, y: -100, z: pos.z }, true)
        }

        // Use the average yaw/forward direction of the original letters so our new rows
        // face the exact same way as BRUNO and SIMON did.
        const refQuat = originals.length ? originals[0].quat.clone() : new THREE.Quaternion()
        const euler = new THREE.Euler().setFromQuaternion(refQuat, 'YXZ')
        // Compute right axis along the original row from the mesh rotation
        const rightAxis = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), euler.y).normalize()
        const backAxis = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), euler.y).normalize()

        const avgCenter = (arr) =>
        {
            const c = new THREE.Vector3()
            for(const item of arr) c.add(item.pos)
            return arr.length ? c.divideScalar(arr.length) : c
        }

        // Compute exact single-row center from all original BRUNO SIMON letters
        const cMid = avgCenter(originals)

        // Refine exact row direction from the two endpoints along rightAxis
        let rowRight = rightAxis.clone()
        if(originals.length >= 2)
        {
            const sortedAll = [...originals].sort((a, b) => a.pos.dot(rightAxis) - b.pos.dot(rightAxis))
            const dir = sortedAll[sortedAll.length - 1].pos.clone().sub(sortedAll[0].pos)
            dir.y = 0
            if(dir.lengthSq() > 0.01)
                rowRight = dir.normalize()
        }

        // Yaw matching the exact vector from left-most letter to right-most letter
        const rowYaw = Math.atan2(-rowRight.z, rowRight.x)
        const rowQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rowYaw)

        const baseFloorY = isFinite(minY) ? minY : 0.05

        // Match the lavender-purple shade of the original landing letters
        const letterMaterial = new MeshDefaultMaterial({
            colorNode: color(0xc9a3ff),
            hasWater: false,
            hasLightBounce: false
        })

        // Single clean row matching the original BRUNO SIMON layout
        const letterHeight = 0.98
        const letterDepth = 0.34
        const spacing = 0.12
        const wordGap = 0.65
        const tokens = 'RUCHITA MAARAN'.split('')

        const items = tokens.map(char =>
        {
            if(char === ' ')
                return { char, geom: null, size: new THREE.Vector3(wordGap, 0, 0) }
            const geom = getLetterGeometry(char, letterHeight, letterDepth)
            const size = new THREE.Vector3()
            geom.boundingBox.getSize(size)
            return { char, geom, size }
        })

        const totalWidth = items.reduce((acc, item, idx) =>
        {
            const extra = (idx < items.length - 1 && item.char !== ' ' && items[idx + 1].char !== ' ') ? spacing : 0
            return acc + item.size.x + extra
        }, 0)

        let cursorX = -totalWidth * 0.5

        for(let idx = 0; idx < items.length; idx++)
        {
            const item = items[idx]
            if(item.char === ' ')
            {
                cursorX += item.size.x
                continue
            }

            const offset = cursorX + item.size.x * 0.5
            const worldX = cMid.x + rowRight.x * offset
            const worldZ = cMid.z + rowRight.z * offset
            const worldY = baseFloorY + item.size.y * 0.5 + 0.02

            const mesh = new THREE.Mesh(item.geom, letterMaterial)
            mesh.name = `ruchitaLetter_${item.char}`

            const obj = this.game.objects.add(
                {
                    model: mesh,
                    updateMaterials: false,
                    castShadow: true,
                    receiveShadow: true,
                    parent: this.game.scene
                },
                {
                    type: 'dynamic',
                    position: { x: worldX, y: worldY, z: worldZ },
                    rotation: { x: rowQuat.x, y: rowQuat.y, z: rowQuat.z, w: rowQuat.w },
                    linearDamping: 0.25,
                    angularDamping: 0.25,
                    sleeping: true,
                    canSleep: true,
                    colliders: [
                        {
                            shape: 'cuboid',
                            parameters: [ item.size.x * 0.5, item.size.y * 0.5, item.size.z * 0.5 ],
                            friction: 0.6,
                            restitution: 0.2,
                            density: 0.35
                        }
                    ]
                }
            )

            const physical = obj.physical
            if(physical?.colliders?.[0])
            {
                physical.colliders[0].setActiveEvents(this.game.RAPIER.ActiveEvents.CONTACT_FORCE_EVENTS)
                physical.colliders[0].setContactForceEventThreshold(5)
                physical.onCollision = (force, position) =>
                {
                    this.game.audio.groups.get('hitBrick').playRandomNext(force, position)
                }
            }

            const nextChar = idx < items.length - 1 ? items[idx + 1].char : ' '
            cursorX += item.size.x + (nextChar !== ' ' ? spacing : 0)
        }
    }

    setKiosk()
    {
        // Interactive point
        const interactivePoint = this.game.interactivePoints.create(
            this.references.items.get('kioskInteractivePoint')[0].position,
            'Map',
            InteractivePoints.ALIGN_RIGHT,
            InteractivePoints.STATE_CONCEALED,
            () =>
            {
                this.game.inputs.interactiveButtons.clearItems()
                this.game.modals.open('map')
                // interactivePoint.hide()
            },
            () =>
            {
                this.game.inputs.interactiveButtons.addItems(['interact'])
            },
            () =>
            {
                this.game.inputs.interactiveButtons.removeItems(['interact'])
            },
            () =>
            {
                this.game.inputs.interactiveButtons.removeItems(['interact'])
            }
        )

        // this.game.map.items.get('map').events.on('close', () =>
        // {
        //     interactivePoint.show()
        // })
    }

    setControls()
    {
        // Interactive point
        const interactivePoint = this.game.interactivePoints.create(
            this.references.items.get('controlsInteractivePoint')[0].position,
            'Controls',
            InteractivePoints.ALIGN_RIGHT,
            InteractivePoints.STATE_CONCEALED,
            () =>
            {
                this.game.inputs.interactiveButtons.clearItems()
                this.game.menu.open('controls')
                interactivePoint.hide()
            },
            () =>
            {
                this.game.inputs.interactiveButtons.addItems(['interact'])
            },
            () =>
            {
                this.game.inputs.interactiveButtons.removeItems(['interact'])
            },
            () =>
            {
                this.game.inputs.interactiveButtons.removeItems(['interact'])
            }
        )

        // Menu instance
        const menuInstance = this.game.menu.items.get('controls')

        menuInstance.events.on('close', () =>
        {
            interactivePoint.show()
        })

        menuInstance.events.on('open', () =>
        {
            if(this.game.inputs.mode === Inputs.MODE_GAMEPAD)
                menuInstance.tabs.goTo('gamepad')
            else if(this.game.inputs.mode === Inputs.MODE_MOUSEKEYBOARD)
                menuInstance.tabs.goTo('mouse-keyboard')
            else if(this.game.inputs.mode === Inputs.MODE_TOUCH)
                menuInstance.tabs.goTo('touch')
        })
    }

    setBonfire()
    {
        const position = this.references.items.get('bonfireHashes')[0].position

        // Particles
        let particles = null
        {
            const emissiveMaterial = this.game.materials.getFromName('emissiveOrangeRadialGradient')
    
            const count = 30
            const elevation = uniform(5)
            const positions = new Float32Array(count * 3)
            const scales = new Float32Array(count)
    
    
            for(let i = 0; i < count; i++)
            {
                const i3 = i * 3
    
                const angle = Math.PI * 2 * Math.random()
                const radius = Math.pow(Math.random(), 1.5) * 1
                positions[i3 + 0] = Math.cos(angle) * radius
                positions[i3 + 1] = Math.random()
                positions[i3 + 2] = Math.sin(angle) * radius
    
                scales[i] = 0.02 + Math.random() * 0.06
            }
            
            const positionAttribute = instancedArray(positions, 'vec3').toAttribute()
            const scaleAttribute = instancedArray(scales, 'float').toAttribute()
    
            const material = new THREE.SpriteNodeMaterial()
            material.outputNode = emissiveMaterial.outputNode
    
            const progress = float(0).toVar()
    
            material.positionNode = Fn(() =>
            {
                const newPosition = positionAttribute.toVar()
                progress.assign(newPosition.y.add(this.localTime.mul(newPosition.y)).fract())
    
                newPosition.y.assign(progress.mul(elevation))
                newPosition.xz.addAssign(this.game.wind.direction.mul(progress))
    
                const progressHide = step(0.8, progress).mul(100)
                newPosition.y.addAssign(progressHide)
                
                return newPosition
            })()
            material.scaleNode = Fn(() =>
            {
                const progressScale = progress.remapClamp(0.5, 1, 1, 0)
                return scaleAttribute.mul(progressScale)
            })()
    
            const geometry = new THREE.CircleGeometry(0.5, 8)
    
            particles = new THREE.Mesh(geometry, material)
            particles.visible = false
            particles.position.copy(position)
            particles.count = count
            this.game.scene.add(particles)
        }

        // Hashes
        {
            const alphaNode = Fn(() =>
            {
                const baseUv = uv(1)
                const distanceToCenter = baseUv.sub(0.5).length()
    
                const voronoi = texture(
                    this.game.noises.voronoi,
                    baseUv
                ).g
    
                voronoi.subAssign(distanceToCenter.remap(0, 0.5, 0.3, 0))
    
                return voronoi
            })()
    
            const material = new MeshDefaultMaterial({
                colorNode: color(0x6F6A87),
                alphaNode: alphaNode,
                hasWater: false,
                hasLightBounce: false
            })
    
            const mesh = this.references.items.get('bonfireHashes')[0]
            mesh.material = material
        }

        // Burn
        const burn = this.references.items.get('bonfireBurn')[0]
        burn.visible = false

        // Interactive point
        this.game.interactivePoints.create(
            this.references.items.get('bonfireInteractivePoint')[0].position,
            'Res(e)t',
            InteractivePoints.ALIGN_RIGHT,
            InteractivePoints.STATE_CONCEALED,
            () =>
            {
                this.game.reset()

                gsap.delayedCall(2, () =>
                {
                    // Bonfire
                    particles.visible = true
                    burn.visible = true
                    this.game.ticker.wait(2, () =>
                    {
                        particles.geometry.boundingSphere.center.y = 2
                        particles.geometry.boundingSphere.radius = 2
                    })

                    // Sound
                    this.game.audio.groups.get('campfire').items[0].positions.push(position)
                })
            },
            () =>
            {
                this.game.inputs.interactiveButtons.addItems(['interact'])
            },
            () =>
            {
                this.game.inputs.interactiveButtons.removeItems(['interact'])
            },
            () =>
            {
                this.game.inputs.interactiveButtons.removeItems(['interact'])
            }
        )
    }

    setAchievement()
    {
        this.events.on('boundingIn', () =>
        {
            this.game.achievements.setProgress('areas', 'landing')
        })
        this.events.on('boundingOut', () =>
        {
            this.game.achievements.setProgress('landingLeave', 1)
        })
    }

    update()
    {
        this.localTime.value += this.game.ticker.deltaScaled * 0.1
    }
}