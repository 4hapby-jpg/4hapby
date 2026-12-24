const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let width, height;
let snowflakes = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

// 눈송이 생성
for (let i = 0; i < 100; i++) {
    snowflakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3 + 1,
        speed: Math.random() * 2 + 0.5,
        wind: Math.random() * 1 - 0.5,
    });
}

// 눈 내리기
function snowfall() {
    ctx.clearRect(0, 0, width, height);

    snowflakes.forEach((snow) => {
        ctx.beginPath();
        ctx.arc(snow.x, snow.y, snow.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.fill();

        snow.y += snow.speed;
        snow.x += snow.wind;

        if (snow.y > height) {
            snow.y = -5;
            snow.x = Math.random() * width;
        }

        if (snow.x > width) snow.x = 0;
        if (snow.x < 0) snow.x = width;
    });

    requestAnimationFrame(snowfall);
}

snowfall();


document.addEventListener('scroll', function () {
    if (window.scrollY >= 240) {
        document.querySelector('nav>ul').classList.add('fixed');
    } else {
        document.querySelector('nav>ul').classList.remove('fixed');
    }
})