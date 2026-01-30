function toggleVideo() {
    const trailer = document.querySelector('.trailer');
    const video = document.querySelector('video');
    
    // สลับคลาส active เพื่อเปิด/ปิดหน้าต่างวิดีโอ
    trailer.classList.toggle('active');
    
    // ถ้าปิดหน้าต่าง ให้หยุดวิดีโอ แต่ถ้าเปิด ให้เริ่มเล่นใหม่ตั้งแต่ต้น
    if (trailer.classList.contains('active')) {
        video.currentTime = 0;
        video.play();
    } else {
        video.pause();
    }
}

function changeBg(bg, title) {
    const banner = document.querySelector('.banner');
    const contents = document.querySelectorAll('.content');
    
    // ลบ ../images/ ออก ให้เหลือแค่ ./movies/ เพื่อให้ตรงกับโครงสร้างที่คุณใช้ในแท็ก img
    banner.style.background = `url("./movies/${bg}")`; 
    banner.style.backgroundSize = 'cover';
    banner.style.backgroundPosition = 'center';

    contents.forEach(content => {
        content.classList.remove('active');
        if (content.classList.contains(title)) {
            content.classList.add('active');
        }
    });
}




// เปิดดูรายละเอียดหนัง
function openDetails(title, price, time) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalPrice').innerText = price;
    document.getElementById('modalTime').innerText = time;
    document.getElementById('detailsModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('detailsModal').style.display = 'none';
}

// ไปหน้าจองที่นั่ง
function goToBooking() {
    closeModal();
    document.getElementById('bookingModal').style.display = 'flex';
    createSeats();
}

function closeBooking() {
    document.getElementById('bookingModal').style.display = 'none';
}

// สร้างที่นั่ง 60 ที่
function createSeats() {
    const seatMap = document.getElementById('seatMap');
    seatMap.innerHTML = ''; // ล้างค่าเก่า
    for (let i = 0; i < 60; i++) {
        const seat = document.createElement('div');
        seat.classList.add('seat');
        seat.onclick = () => seat.classList.toggle('selected');
        seatMap.appendChild(seat);
    }
}

function confirmBooking() {
    alert('จองตั๋วสำเร็จ! เตรียมรับ Digital Ticket ในขั้นตอนถัดไป');
    closeBooking();
}


//สั่งให้ตั๋วแสดงผลข้อมูลจริง********************




function confirmBooking() {
    // ดึงเลขที่นั่งที่เลือก (คลาส selected)
    const selectedSeats = document.querySelectorAll('.seat.selected');
    
    if (selectedSeats.length === 0) {
        alert('กรุณาเลือกที่นั่งก่อนครับ!');
        return;
    }

    // เตรียมข้อมูลไปโชว์ในตั๋ว
    const movieName = document.getElementById('modalTitle').innerText;
    const movieTime = document.getElementById('modalTime').innerText;
    const moviePrice = document.getElementById('modalPrice').innerText;
    const seatsArray = Array.from(selectedSeats).map((_, index) => "S" + (index + 1)); // จำลองเลขที่นั่ง

    // ใส่ข้อมูลลงในหน้าตั๋ว
    document.getElementById('ticketMovieName').innerText = movieName;
    document.getElementById('ticketTime').innerText = movieTime;
    document.getElementById('ticketPrice').innerText = moviePrice;
    document.getElementById('ticketSeats').innerText = seatsArray.join(', ');

    // สั่งเปิด Modal ตั๋ว และปิดหน้าจอง
    document.getElementById('bookingModal').style.display = 'none';
    document.getElementById('ticketModal').style.display = 'flex';
}

function closeTicket() {
    document.getElementById('ticketModal').style.display = 'none';
}


window.addEventListener("scroll", function() {
    var header = document.querySelector("header");
    // ถ้าเลื่อนลงมามากกว่า 50px ให้เติมคลาส sticky
    header.classList.toggle("sticky", window.scrollY > 50);
});




// ********************************Cinema Chat AI (หน้าแนะนำหนังอัจฉริยะ)

// ฟังก์ชันสลับ AI และทักทายตามนิสัย
function selectAI(name, status) {
    document.getElementById('currentAIName').innerText = name;
    document.getElementById('currentAIStatus').innerText = "กำลังออนไลน์ - " + status;

    const messageContainer = document.getElementById('chatMessages');
    
    // กำหนดคำทักทายตามคาแรกเตอร์
    let greeting = "";
    if (name === 'Mina') greeting = "สวัสดีค่ะพี่ชาย/พี่สาว วันนี้อยากดูหนังแนวไหน มิน่าแนะนำแบบหวานๆ ให้ได้นะคะ 😊";
    else if (name === 'Joker') greeting = "ว่าไง... มีอะไรก็รีบพูดมา เราไม่มีเวลามาแนะนำหนังให้คุณทั้งวันหรอกนะคะ";
    else if (name === 'Shy') greeting = "เอ่อ... คือว่า... สวัสดีครับ ผมชื่อ Shy นะครับ ถ้าอยากหาหนังดู... ผมพอจะช่วยได้นิดหน่อยครับ";
    else if (name === 'Sunny') greeting = "ไฮสวัสดีดีจ้าพี่สาวสุดสวยและพ่อหนุ่มสุดหล่อ ทั้งหลาย พร้อมลุยหรือยังเอ่ย? วันนี้ให้ฉันแนะนำแบบจัดหนังเด็ดๆให้เลย! มั่นใจว่าคุณต้องชอบแน่นอน";
    else if (name === 'Alex') greeting = "ไง! ถ้าว่างนักก็มาดูหนังเลยเจ้าตัวดี จะดูหนังแนวไหนก็บอกมา ไม่ต้องลีลา ผมชอบแบบรวบรัดจัดเต็ม!";
    else if (name === 'Prince') greeting = "ยินดีที่ได้พบคุณนะครับ ผมคัดสรรหนังที่ดีที่สุดมาเพื่อคนพิเศษอย่างคุณโดยเฉพาะเลยครับ";

    messageContainer.innerHTML = `<div class="message ai-message">${greeting}</div>`;

    // อัปเดตแถบสี Active
    document.querySelectorAll('.ai-item').forEach(item => {
        item.classList.remove('active');
        if(item.querySelector('.ai-name').innerText.includes(name)) item.classList.add('active');
    });
}

// ฟังก์ชันส่งข้อความ
function sendMessage() {
    const input = document.getElementById('userInput');
    const container = document.getElementById('chatMessages');
    const currentAI = document.getElementById('currentAIName').innerText;

    if (input.value.trim() !== "") {
        const userMsg = document.createElement('div');
        userMsg.className = 'message user-message';
        userMsg.innerText = input.value;
        container.appendChild(userMsg);

        const val = input.value;
        input.value = "";

        setTimeout(() => {
            const aiMsg = document.createElement('div');
            aiMsg.className = 'message ai-message';
            let userText = val.toLowerCase();
            let response = ""; // ตัวแปรเก็บคำตอบ

            // --- เช็คเงื่อนไขคำสำคัญก่อน (ขอบคุณ / ไม่) ---
            if (userText.includes("ขอบคุณ") || userText.includes("thanks")) {
                if (currentAI === 'Mina') response = "ยินดีที่สุดเลยค่ะพี่ชาย/พี่สาว มีอะไรให้มิน่าช่วยอีกบอกได้เลยน้าา 😊";
                else if (currentAI === 'Joker') response = "หึ... ไม่ต้องมาขอบคุณเราหรอก ไปดูหนังซะเถอะ";
                else if (currentAI === 'Shy') response = "ดะ...ดีใจที่คุณชอบนะครับ";
                else if (currentAI === 'Sunny') response = "ยินดีที่ได้ช่วยเหลือเธอน้า ถ้ามีอะไรอยากให้ช่วยก็บอกมาได้เลยนะจ๊ะสุดสวย/สุดหล่อทั้งหลาย";
                else if (currentAI === 'Alex') response = "วางไว้ตรงนั้นแหละ กว่าจะเจอที่ถูกใจได้นะ!";
                else if (currentAI === 'Prince') response = "ด้วยความยินดีครับ หวังว่าคุณจะสนุกกับหนังที่ผมแนะนำนะครับ 😊";
            } 
            else if (userText.includes("ไม่")) {
                if (currentAI === 'Mina') response = "งื้อออ ไม่ถูกใจหรอคะTT งั้นลองดูเรื่อง Bad boys แทนไหมคะ มิน่าตั้งใจเลือกใหม่เลยนะ!";
                else if (currentAI === 'Joker') response = "เรื่องมากจริงๆนะเธอเนี้ย งั้นก็ลองดูเรื่อง Nobody 2 ถ้ายังไม่ชอบอีกก็ไม่ต้องดูแล้ว";
                else if (currentAI === 'Shy') response = "ผมขอโทษจริงนะครับที่ทำให้คุณไม่พอใจ ยกโทษให้ผมด้วยนะครับ.. ถ้างั้นดูเรื่อง Sisu แทนก็ได้นะครับ...";
                else if (currentAI === 'Sunny') response = "อุ๊ยตายเธอไม่ถูกใจงั้นหรอ ฉนว่ามันก็สนุกดีออกนะ ถ้างั้นก็เรื่อง Inception ล่ะเป็นไงถูกใจเธอแน่นอน";
                else if (currentAI === 'Alex') response = "ทำไมถึงเป็นคนที่เรื่องมากขนาดนี้กันนะ เหนื่อยใจจริง! ถ้าไม่ชองงั้นก็เอาเรื่อง Black Demon ไปทีนี้อย่ามากบอกว่าไม่ชอบอีกนะ!";
                else if (currentAI === 'Prince') response = "ขออภัยจริงๆ ครับที่ยังไม่ถูกใจคุณ เดี๋ยวผมจะคัดสรรเรื่องที่เพอร์เฟกต์กว่าเดิมให้ทันทีครับ จากที่ผมได้หาเรื่องที่ดีที่สุดผมมันใจว่าเรื่อง  The Next Gun คุณจะต้องชอบมันแน่ๆครับ";
                
            }
            // --- ถ้าไม่มีคำสำคัญ ให้ตอบตามสไตล์ของแต่ละคนตามแนวหนังที่พิมพ์มา ---
            else {
                if (currentAI === 'Mina') response = `แนว ${val} หรอคะ? มิน่าเลือกเรื่องที่น่ารักที่สุดให้เลยค่ะ! สนในเป็นเรื่อง The tank ไหมคะ สนุกแน่นอน`;
                else if (currentAI === 'Joker') response = `ถ้าจะดู ${val} ก็เรื่อง The 65 นี่พอใช้ได้ ไปดูซะจะได้จบๆ`;
                else if (currentAI === 'Shy') response = `ชอบแนว ${val} หรอครับ ผมไม่แน่ใจว่าคุณจะชอบเรื่อง Pixels ไหมนะแต่อยากให้ลองดูครับ`;
                else if (currentAI === 'Sunny') response = `แหมเธอชอบแนว ${val} งั้นหรอคะเธอนี่น่าสนใจจริงๆน้า งั้นฉันแนะเรื่อง Red Notince ล่ะเป็นไงรับรองว่าเร้าใจแน่นอนจ่ะ`;
                else if (currentAI === 'Alex') response = `เหอะ! ที่แท้ก็ชอบดูแนว ${val} งั้นหรอรสนิยมแปลกใช้ได้เลยนะ เอาหนังเรื่อง Escape ไปดูไป!  `;
                else if (currentAI === 'Prince') response = `คุณเลือกแนว ${val} ได้น่าประทับใจมากครับ สมกับเป็นคุณจริงๆ`;
                
            }

            // ✅ ใส่ข้อความลงในกล่องแล้วแสดงผล
            aiMsg.innerText = response;
            container.appendChild(aiMsg);
            
            // เลื่อนลงล่างสุดแบบนุ่มนวล
            container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
        }, 800);
        
        container.scrollTop = container.scrollHeight;
    }
}

// สั่งให้รันฟังก์ชันทันทีที่โหลดหน้าเว็บเสร็จ
document.addEventListener('DOMContentLoaded', () => {
    // ให้ Mina เป็นคนทักทายคนแรก (คุณสามารถเปลี่ยนเป็นชื่ออื่นได้)
    selectAI('Mina', 'น่ารักขี้อ้อน อ่อนโยน');
});




//*************************My mood Board*****************************//
document.addEventListener('DOMContentLoaded', () => {
    // ระบบคลิกเพื่อเลือกคะแนนดาว
    const stars = document.querySelectorAll('.star');
    const ratingInput = document.getElementById('selectedRating');

    stars.forEach(star => {
        star.addEventListener('click', () => {
            const val = star.getAttribute('data-value');
            ratingInput.value = val;
            
            // เปลี่ยนสีดาวที่เลือกและดวงก่อนหน้าให้เป็นสีเหลือง
            stars.forEach(s => {
                s.classList.toggle('active', s.getAttribute('data-value') <= val);
            });
        });
    });
});

// ฟังก์ชันสำหรับส่งข้อมูลรีวิว
function addReview() {
    const movie = document.getElementById('reviewMovie').value;
    const mood = document.getElementById('reviewMood').value;
    const rating = document.getElementById('selectedRating').value;
    const text = document.getElementById('reviewText').value;
    const imageInput = document.getElementById('reviewImage');
    const grid = document.getElementById('moodGrid');

    // ตรวจสอบความถูกต้องของข้อมูล
    if (!movie || !text || rating === "0") {
        alert("กรุณาใส่ชื่อหนัง เลือกคะแนน และเขียนความรู้สึกด้วยนะคะ!");
        return;
    }

    const processCard = (imgSrc = "") => {
        const hasImage = imgSrc !== "";
        const card = document.createElement('div');
        
        // ถ้าไม่มีรูปภาพ จะเพิ่ม class 'no-image' เพื่อให้ CSS สั่งยืดเต็มแถว
        card.className = `mood-card ${mood} ${hasImage ? '' : 'no-image'}`;

        let emoji = mood === "orange-mood" ? "🔥" : mood === "blue-mood" ? "🌊" : "👻";
        let label = mood === "orange-mood" ? "Energetic" : mood === "blue-mood" ? "Melancholy" : "Chilling";

        card.innerHTML = `
            <div class="mood-header">
                <span>${emoji}</span><span>${label}</span>
            </div>
            ${hasImage ? `<img src="${imgSrc}" alt="${movie}">` : ''}
            <div class="mood-content">
                <div class="rating-display">${"⭐".repeat(rating)} (${rating}/5)</div>
                <h3>${movie}</h3>
                <p>"${text}"</p>
                <div class="reviewer">- You (Just now)</div>
            </div>
        `;
        
        // เพิ่มรีวิวใหม่เข้าไปที่ด้านบนสุดของ Grid
        grid.prepend(card);
        
        // ล้างค่าในฟอร์มหลังจากโพสต์สำเร็จ
        resetForm();
    };

    // ตรวจสอบว่ามีการอัปโหลดรูปภาพหรือไม่
    if (imageInput.files && imageInput.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => processCard(e.target.result);
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        processCard(); // ทำงานแบบไม่มีรูปภาพ
    }
}

function resetForm() {
    document.getElementById('reviewMovie').value = "";
    document.getElementById('reviewText').value = "";
    document.getElementById('selectedRating').value = "0";
    document.getElementById('reviewImage').value = "";
    document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
}



//---------------------My Cinema---------------------
