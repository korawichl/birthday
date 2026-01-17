let currentPin = "";
let score = 0;
const supportMsgs = ["อธิษฐานเลยคนเก่ง ✨", "เค้าอยู่ข้างๆ เสมอนะ 💗", "ขอให้สมหวังทุกอย่างเลย 🌈", "คนดีของเค้าเก่งที่สุด 🥰", "อยากเห็นเธอยิ้มแบบนี้ทุกวันเลย"];

// ฟังก์ชันสั่นมือถือ (Haptic)
const triggerVibrate = (ms = 50) => { if (window.navigator.vibrate) window.navigator.vibrate(ms); };

// เสียงประกอบ
function playSFX(id) {
    const el = document.getElementById(id);
    if (el) { el.currentTime = 0; el.play().catch(e => {}); }
}

// หน้าโหลด
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').style.opacity = '0';
        setTimeout(() => document.getElementById('loader').style.display = 'none', 800);
    }, 2000);
});

// เปลี่ยนหน้า
function goToPage(id) {
    document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// สร้างปุ่ม PIN
const pinPad = document.getElementById('pinPad');
const keys = ['1','2','3','4','5','6','7','8','9','del','0','ok'];
keys.forEach(key => {
    const btn = document.createElement('button');
    btn.className = 'pin-btn';
    btn.innerText = key === 'del' ? '❌' : (key === 'ok' ? '✔' : key);
    if(key === 'del') btn.style.color = '#ff4d4d';
    if(key === 'ok') btn.style.color = '#4CAF50';
    btn.onclick = () => {
        triggerVibrate(30); playSFX('sfxClick');
        if(key === 'del') currentPin = "";
        else if(key === 'ok') checkPin();
        else if(currentPin.length < 6) currentPin += key;
        document.getElementById('pinDisplay').innerText = "*".repeat(currentPin.length);
    };
    pinPad.appendChild(btn);
});

function checkPin() {
    if(currentPin === "010925") {
        triggerVibrate([50, 30, 50]); playSFX('sfxCorrect');
        makeConfetti(); goToPage('p3'); startMemorySlide();
    } else {
        document.getElementById('pinHint').innerText = "ลืมหรอยะ 😠";
        document.getElementById('pinHint').style.color = "red";
        currentPin = ""; document.getElementById('pinDisplay').innerText = "";
        setTimeout(() => {
            document.getElementById('pinHint').innerText = "รหัสวันสำคัญของเราไง (วว ดด ปป)";
            document.getElementById('pinHint').style.color = "var(--sweet-pink)";
        }, 2000);
    }
}

// มินิเกม
const gameInterval = setInterval(() => {
    if(document.getElementById('p1').classList.contains('active')) {
        const item = document.createElement('div');
        item.className = 'game-item';
        item.innerHTML = '💗';
        item.style.fontSize = '30px';
        item.style.left = Math.random() * 80 + '%';
        item.style.top = '-50px';
        document.getElementById('gameBox').appendChild(item);
        setTimeout(() => { item.style.transition = 'top 3s linear'; item.style.top = '250px'; }, 10);
        item.onclick = () => {
            score++; triggerVibrate(40); playSFX('sfxClick');
            document.getElementById('score').innerText = score + " / 5";
            item.remove();
            if(score >= 5) { 
                document.getElementById('bgMusic').play(); 
                makeConfetti(); playSFX('sfxCorrect'); goToPage('p2'); 
            }
        };
        setTimeout(() => item.remove(), 3100);
    }
}, 1000);

// สไลด์ (รูปละ 2 วิ)
function startMemorySlide() {
    const slides = document.querySelectorAll('.slide');
    let i = 0;
    const sInt = setInterval(() => {
        slides[i].classList.remove('active');
        i++;
        if(i < slides.length) slides[i].classList.add('active');
        else clearInterval(sInt);
    }, 2000);
    setTimeout(() => goToPage('p4'), 6000);
}

// จดหมาย
function openLetter() {
    triggerVibrate(100); playSFX('sfxFirework');
    document.getElementById('env').classList.add('open');
    setTimeout(() => document.getElementById('fullLetter').classList.add('show'), 700);
}

// เป่าเค้ก
function shinchanBlow() {
    document.getElementById('blowBtn').style.display = 'none';
    const shin = document.getElementById('shin');
    shin.classList.add('move-in');
    setTimeout(() => {
        playSFX('sfxBlow');
        document.getElementById('flame').innerHTML = '💨';
        setTimeout(() => {
            document.getElementById('flame').style.opacity = '0';
            makeConfetti(); document.getElementById('wishBox').style.display = 'block';
        }, 600);
    }, 1500);
}

function showSupportMsg() {
    const t = document.getElementById('supportText');
    if(document.getElementById('wishText').value.length > 0) {
        if(t.style.opacity == "0") {
            t.innerText = supportMsgs[Math.floor(Math.random()*supportMsgs.length)];
            t.style.opacity = "1";
        }
    } else t.style.opacity = "0";
}

// ฉากจบ
function startFinalSky() {
    playSFX('sfxMagic');
    document.getElementById('p5').style.display = 'none';
    document.body.classList.add('night-mode');
    document.getElementById('closeEyes').style.display = 'block';
    let count = 0;
    const riseInt = setInterval(() => {
        const s = document.createElement('div');
        s.className = 'rising-star';
        s.style.left = Math.random() * 100 + 'vw';
        s.style.width = s.style.height = (Math.random() * 8 + 4) + 'px';
        document.body.appendChild(s);
        if(++count > 50) clearInterval(riseInt);
    }, 100);
    setTimeout(() => {
        document.getElementById('closeEyes').innerHTML = "คำอธิษฐานส่งถึงดาวแล้ว...<br>ขอให้เธอมีความสุขที่สุดนะครับ 🌠";
    }, 6000);
}

function makeConfetti() {
    for(let i=0; i<30; i++) {
        const c = document.createElement('div');
        c.className = 'rising-star'; // ใช้แอนิเมชันใกล้เคียงกัน
        c.style.backgroundColor = ['#ff8eb3', '#ffd700', '#fff'][Math.floor(Math.random()*3)];
        c.style.left = Math.random() * 100 + 'vw';
        c.style.bottom = '0';
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 3000);
    }
}
function showSupportMsg() {
    const t = document.getElementById('supportText');
    const input = document.getElementById('wishText');
    
    if(input.value.length > 0) {
        // ถ้าพิมพ์อยู่และข้อความยังไม่แสดง ให้สุ่มคำพูดใหม่
        if(!t.classList.contains('show')) {
            t.innerText = supportMsgs[Math.floor(Math.random() * supportMsgs.length)];
            t.classList.add('show');
        }
    } else {
        // ถ้าลบจนว่าง ให้ซ่อนข้อความ
        t.classList.remove('show');
    }
}