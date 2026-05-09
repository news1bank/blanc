const container = document.querySelector('.container');
const layers = document.querySelectorAll('.layer');
const centerText = document.querySelector('.center-text');

layers.forEach(layer => {
    const blurValue = layer.getAttribute('data-blur');
    const images = layer.querySelectorAll('.image');
    images.forEach(image => {
        image.style.filter = `blur(${blurValue})`;
    });
});

function updateParallax(x, y, width, height) {
    const centerX = width / 2;
    const centerY = height / 2;

    layers.forEach(layer => {
        const intensivity = parseFloat(layer.getAttribute('data-intensivity'));
        const images = layer.querySelectorAll('.image');
        images.forEach(image => {
            const deltaX = (x - centerX) * intensivity;
            const deltaY = (y - centerY) * intensivity;
            image.style.transform = `translate(${-deltaX}px, ${-deltaY}px)`;
        });
    });

    const textIntensivity = 0.03;
    const textDeltaX = (x - centerX) * textIntensivity;
    const textDeltaY = (y - centerY) * textIntensivity;
    centerText.style.transform = `translate(-50%, -50%) translate(${-textDeltaX}px, ${-textDeltaY}px)`;
}

container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    updateParallax(e.clientX - rect.left, e.clientY - rect.top, rect.width, rect.height);
});

window.addEventListener('deviceorientation', (e) => {
    const x = (e.gamma + 30) * (window.innerWidth / 60); 
    const y = (e.beta + 30) * (window.innerHeight / 60);
    
    updateParallax(x, y, window.innerWidth, window.innerHeight);
});

container.addEventListener('mouseleave', () => {
    layers.forEach(layer => {
        const images = layer.querySelectorAll('.image');
        images.forEach(image => {
            image.style.transform = `translate(0, 0)`;
        });
    });
    centerText.style.transform = `translate(-50%, -50%)`;
});
