const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const input = document.getElementById('textInput');
// 在现有的 script.js 中添加
const audio = document.getElementById('seaAudio');
document.addEventListener('click', () => {
  audio.muted = false;
  audio.play();
});

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const seaY = canvas.height * 0.6;
let mouseX = -1000, drift = 0, t = 0;
let sentence = "The Garden of Forking Paths";
let letters = sentence.split('');


// 鼠标跟踪
canvas.addEventListener('mousemove', e => mouseX = e.clientX);

// 输入处理
input.value = sentence;
input.addEventListener('input', () => {
  sentence = input.value || " ";
  letters = sentence.split('');
});

// 创建元素数组
const createArray = (count, generator) => Array.from({length: count}, generator);

// 字母雨
let rain = createArray(60, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * seaY,
  c: letters[Math.random() * letters.length | 0]
}));

// 海底点
const dots = createArray(300, () => ({
  x: Math.random() * canvas.width,
  y: seaY + Math.random() * (canvas.height - seaY)
}));

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = '33px serif';
  
  // 字母雨
  ctx.fillStyle = '#324E64 ';
  rain.forEach(r => {
    ctx.fillText(r.c, r.x, r.y);
    r.y += 0.6;
    
    if (r.y > seaY) {
      r.y = 0;
      r.x = Math.random() * canvas.width;
      r.c = letters[Math.random() * letters.length | 0];
    }
  });
  
  // 海平面波浪文字
  drift += 0.4;
  letters.forEach((letter, i) => {
    let x = i * 24 + 50 - drift;
    if (x < -50) x += canvas.width;
    
    let wave = Math.sin(i * 0.5 + t) * 20;
    const dist = Math.abs(x - mouseX);
    if (dist < 120) wave -= (120 - dist) * 0.5;
    
    ctx.fillText(letter, x, seaY + wave);
  });
  
  // 海底点
  ctx.fillStyle = '#84572F';
  dots.forEach(d => {
    ctx.beginPath();
    ctx.arc(d.x, d.y, 1, 0, Math.PI * 2);
    ctx.fill();
  });
  
  t += 0.05;
  requestAnimationFrame(draw);
}

draw();
