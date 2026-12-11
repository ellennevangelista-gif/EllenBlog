import * as THREE from 'three';

// 1. Criando a cena
const cena = new THREE.Scene();

// 2. Criando a câmera
const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 0, 8);

// Limites visíveis da câmera
const areaVisivel = {
    largura: 8 * Math.tan(THREE.MathUtils.degToRad(60 / 2))
        * camera.aspect,
    altura: 8 * Math.tan(THREE.MathUtils.degToRad(60 / 2))
};

// 3. Criando o renderizador
const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// 4. Inserindo o cenário no HTML
const container = document.getElementById('cenario-elfico');

container.appendChild(renderer.domElement);
renderer.domElement.style.pointerEvents = 'none';

// 5. Criando a borboleta
const borboleta = new THREE.Group();

// Material das asas
const materialAsas = new THREE.MeshBasicMaterial({
    color: 0xD94DDB,
    side: THREE.DoubleSide
});

// Formato de uma asa
const formatoAsa = new THREE.Shape();

formatoAsa.moveTo(0, 0);
formatoAsa.bezierCurveTo(0.1, 0.55, 0.55, 0.65, 0.62, 0.25);
formatoAsa.bezierCurveTo(0.67, 0.02, 0.35, -0.05, 0, 0);

// Geometria da asa
const geometriaAsa = new THREE.ShapeGeometry(formatoAsa);

// Asa direita
const asaDireita = new THREE.Group();
asaDireita.position.x = 0.03;

const meshDireita = new THREE.Mesh(geometriaAsa, materialAsas);
asaDireita.add(meshDireita);

// Asa esquerda
const asaEsquerda = new THREE.Group();
asaEsquerda.position.x = -0.03;
asaEsquerda.scale.x = -1;

const meshEsquerda = new THREE.Mesh(geometriaAsa, materialAsas);
asaEsquerda.add(meshEsquerda);

// Corpo da borboleta
const corpo = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0x05012D })
);

corpo.scale.y = 2.5;

// Montando a borboleta
borboleta.add(asaDireita, asaEsquerda, corpo);
borboleta.position.set(0, 0, 0);

cena.add(borboleta);

// 6. Renderizando a cena
// 6. Animação da borboleta
const relogio = new THREE.Clock();

function animar() {
    requestAnimationFrame(animar);

    const tempo = relogio.getElapsedTime();

    // Movimento das asas
    asaDireita.rotation.y = Math.sin(tempo * 12) * 0.7;
    asaEsquerda.rotation.y = -Math.sin(tempo * 12) * 0.7;

    // Voo por toda a área visível
borboleta.position.x =
    Math.sin(tempo * 0.7) * (areaVisivel.largura - 0.8);

borboleta.position.y =
    Math.sin(tempo * 1.1) * (areaVisivel.altura - 0.8);

    renderer.render(cena, camera);
   
}
 // Adaptação ao tamanho da janela
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

    areaVisivel.largura = 8 * Math.tan(
        THREE.MathUtils.degToRad(60 / 2)
    ) * camera.aspect;

    areaVisivel.altura = 8 * Math.tan(
        THREE.MathUtils.degToRad(60 / 2)
    );
});

animar();