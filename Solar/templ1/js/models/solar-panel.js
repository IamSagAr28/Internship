// Solar Panel 3D Model Generator
class SolarPanel {
    constructor(options = {}) {
        this.width = options.width || 1.0;
        this.height = options.height || 1.7;
        this.depth = options.depth || 0.035;
        this.cellColor = options.cellColor || { r: 0.1, g: 0.2, b: 0.4 };
        this.group = new THREE.Group();

        this.layers = {
            frame: null,
            glass: null,
            cells: null,
            backsheet: null
        };

        this.createPanel();
    }

    createPanel() {
        // Create frame (aluminum)
        this.createFrame();

        // Create backsheet
        this.createBacksheet();

        // Create solar cells
        this.createSolarCells();

        // Create glass cover
        this.createGlass();
    }

    createFrame() {
        const frameThickness = 0.04;
        const frameMaterial = new THREE.MeshStandardMaterial({
            color: 0x808080,
            metalness: 0.9,
            roughness: 0.3
        });

        // Top frame
        const topGeometry = new THREE.BoxGeometry(
            this.width,
            frameThickness,
            this.depth
        );
        const top = new THREE.Mesh(topGeometry, frameMaterial);
        top.position.y = this.height / 2;
        top.castShadow = true;
        top.receiveShadow = true;

        // Bottom frame
        const bottom = new THREE.Mesh(topGeometry, frameMaterial);
        bottom.position.y = -this.height / 2;
        bottom.castShadow = true;
        bottom.receiveShadow = true;

        // Left frame
        const sideGeometry = new THREE.BoxGeometry(
            frameThickness,
            this.height,
            this.depth
        );
        const left = new THREE.Mesh(sideGeometry, frameMaterial);
        left.position.x = -this.width / 2;
        left.castShadow = true;
        left.receiveShadow = true;

        // Right frame
        const right = new THREE.Mesh(sideGeometry, frameMaterial);
        right.position.x = this.width / 2;
        right.castShadow = true;
        right.receiveShadow = true;

        this.layers.frame = new THREE.Group();
        this.layers.frame.add(top, bottom, left, right);
        this.group.add(this.layers.frame);
    }

    createBacksheet() {
        const geometry = new THREE.BoxGeometry(
            this.width - 0.08,
            this.height - 0.08,
            0.002
        );

        const material = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            metalness: 0.1,
            roughness: 0.8
        });

        this.layers.backsheet = new THREE.Mesh(geometry, material);
        this.layers.backsheet.position.z = -this.depth / 2 + 0.001;
        this.layers.backsheet.receiveShadow = true;
        this.group.add(this.layers.backsheet);
    }

    createSolarCells() {
        const cellsGroup = new THREE.Group();
        const cellSize = 0.156; // Standard 156mm cells
        const gap = 0.003;
        const cellsPerRow = Math.floor((this.width - 0.1) / (cellSize + gap));
        const cellsPerColumn = Math.floor((this.height - 0.1) / (cellSize + gap));

        const cellGeometry = new THREE.BoxGeometry(cellSize, cellSize, 0.0003);
        const cellMaterial = new THREE.MeshStandardMaterial({
            color: new THREE.Color(
                this.cellColor.r,
                this.cellColor.g,
                this.cellColor.b
            ),
            metalness: 0.6,
            roughness: 0.4,
            emissive: new THREE.Color(
                this.cellColor.r * 0.2,
                this.cellColor.g * 0.2,
                this.cellColor.b * 0.2
            )
        });

        const startX = -(cellsPerRow - 1) * (cellSize + gap) / 2;
        const startY = -(cellsPerColumn - 1) * (cellSize + gap) / 2;

        for (let row = 0; row < cellsPerColumn; row++) {
            for (let col = 0; col < cellsPerRow; col++) {
                const cell = new THREE.Mesh(cellGeometry, cellMaterial);
                cell.position.x = startX + col * (cellSize + gap);
                cell.position.y = startY + row * (cellSize + gap);
                cell.position.z = 0.005;
                cell.castShadow = true;
                cellsGroup.add(cell);

                // Add grid lines on cells
                const lineGeometry = new THREE.EdgesGeometry(cellGeometry);
                const lineMaterial = new THREE.LineBasicMaterial({
                    color: 0x333333,
                    linewidth: 1
                });
                const edges = new THREE.LineSegments(lineGeometry, lineMaterial);
                cell.add(edges);
            }
        }

        this.layers.cells = cellsGroup;
        this.group.add(cellsGroup);
    }

    createGlass() {
        const geometry = new THREE.BoxGeometry(
            this.width - 0.08,
            this.height - 0.08,
            0.003
        );

        const material = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            metalness: 0,
            roughness: 0.1,
            transparent: true,
            opacity: 0.3,
            transmission: 0.9,
            thickness: 0.5,
            envMapIntensity: 1
        });

        this.layers.glass = new THREE.Mesh(geometry, material);
        this.layers.glass.position.z = this.depth / 2;
        this.layers.glass.castShadow = true;
        this.layers.glass.receiveShadow = true;
        this.group.add(this.layers.glass);
    }

    // Add glow effect
    addGlow(color = 0xffd700, intensity = 0.5) {
        const glowGeometry = new THREE.BoxGeometry(
            this.width + 0.02,
            this.height + 0.02,
            this.depth + 0.02
        );

        const glowMaterial = new THREE.MeshBasicMaterial({
            color: color,
            transparent: true,
            opacity: 0,
            side: THREE.BackSide
        });

        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        this.group.add(glow);

        return glow;
    }

    // Separate layers (for detail view animation)
    separateLayers(distance = 0.3) {
        if (this.layers.glass) {
            this.layers.glass.position.z = this.depth / 2 + distance;
        }
        if (this.layers.cells) {
            this.layers.cells.position.z = distance * 0.5;
        }
        if (this.layers.backsheet) {
            this.layers.backsheet.position.z = -this.depth / 2 - distance * 0.5;
        }
    }

    // Reset layer positions
    resetLayers() {
        if (this.layers.glass) {
            this.layers.glass.position.z = this.depth / 2;
        }
        if (this.layers.cells) {
            this.layers.cells.position.z = 0.005;
        }
        if (this.layers.backsheet) {
            this.layers.backsheet.position.z = -this.depth / 2 + 0.001;
        }
    }

    // Get the Three.js group
    getGroup() {
        return this.group;
    }

    // Update cell color (for different panel types)
    updateCellColor(color) {
        this.cellColor = color;
        if (this.layers.cells) {
            this.layers.cells.children.forEach(cell => {
                if (cell.material) {
                    cell.material.color.setRGB(color.r, color.g, color.b);
                    cell.material.emissive.setRGB(color.r * 0.2, color.g * 0.2, color.b * 0.2);
                }
            });
        }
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
    module.exports = SolarPanel;
}
