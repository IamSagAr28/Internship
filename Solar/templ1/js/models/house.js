// 3D House Model Generator for Calculator Page
class House {
    constructor() {
        this.group = new THREE.Group();
        this.roof = null;
        this.walls = null;
        this.createHouse();
    }

    createHouse() {
        // Create walls
        this.createWalls();

        // Create roof
        this.createRoof();

        // Create windows
        this.createWindows();

        // Create door
        this.createDoor();
    }

    createWalls() {
        const wallMaterial = new THREE.MeshStandardMaterial({
            color: 0xf5f5dc,
            roughness: 0.8,
            metalness: 0.1
        });

        // Main box for house
        const houseGeometry = new THREE.BoxGeometry(3, 2, 3);
        const house = new THREE.Mesh(houseGeometry, wallMaterial);
        house.position.y = 1;
        house.castShadow = true;
        house.receiveShadow = true;

        this.walls = house;
        this.group.add(house);
    }

    createRoof() {
        const roofMaterial = new THREE.MeshStandardMaterial({
            color: 0x8b4513,
            roughness: 0.9,
            metalness: 0.1
        });

        // Roof shape (pyramid)
        const roofGeometry = new THREE.ConeGeometry(2.3, 1.5, 4);
        const roof = new THREE.Mesh(roofGeometry, roofMaterial);
        roof.position.y = 2.75;
        roof.rotation.y = Math.PI / 4;
        roof.castShadow = true;
        roof.receiveShadow = true;

        this.roof = roof;
        this.group.add(roof);
    }

    createWindows() {
        const windowMaterial = new THREE.MeshPhysicalMaterial({
            color: 0x87ceeb,
            metalness: 0.1,
            roughness: 0.1,
            transparent: true,
            opacity: 0.6,
            transmission: 0.7
        });

        const windowGeometry = new THREE.BoxGeometry(0.5, 0.6, 0.05);

        // Front windows
        const window1 = new THREE.Mesh(windowGeometry, windowMaterial);
        window1.position.set(-0.7, 1.2, 1.51);
        this.group.add(window1);

        const window2 = new THREE.Mesh(windowGeometry, windowMaterial);
        window2.position.set(0.7, 1.2, 1.51);
        this.group.add(window2);
    }

    createDoor() {
        const doorMaterial = new THREE.MeshStandardMaterial({
            color: 0x654321,
            roughness: 0.7,
            metalness: 0.2
        });

        const doorGeometry = new THREE.BoxGeometry(0.6, 1.2, 0.05);
        const door = new THREE.Mesh(doorGeometry, doorMaterial);
        door.position.set(0, 0.6, 1.51);
        this.group.add(door);

        // Door knob
        const knobGeometry = new THREE.SphereGeometry(0.03, 16, 16);
        const knobMaterial = new THREE.MeshStandardMaterial({
            color: 0xffd700,
            metalness: 0.9,
            roughness: 0.2
        });
        const knob = new THREE.Mesh(knobGeometry, knobMaterial);
        knob.position.set(0.25, 0.6, 1.54);
        this.group.add(knob);
    }

    // Get roof position for panel placement
    getRoofPosition() {
        return {
            x: 0,
            y: 2.75,
            z: 0
        };
    }

    // Get the Three.js group
    getGroup() {
        return this.group;
    }

    // Dispose of resources
    dispose() {
        this.group.traverse((object) => {
            if (object.geometry) {
                object.geometry.dispose();
            }
            if (object.material) {
                if (Array.isArray(object.material)) {
                    object.material.forEach(material => material.dispose());
                } else {
                    object.material.dispose();
                }
            }
        });
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = House;
}
