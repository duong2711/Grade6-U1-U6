// MCQscript.js - Phiên bản Fix lỗi hiển thị chi tiết

// 🚨 CẤU HÌNH FIREBASE (Giữ nguyên) 🚨
const firebaseConfig = {
    apiKey: "AIzaSyB7Nx0AvJqcdMpoQEdqbQMM4EKg18iIIlQ",
  authDomain: "grad6-u1-to.firebaseapp.com",
  projectId: "grad6-u1-to",
  storageBucket: "grad6-u1-to.firebasestorage.app",
  messagingSenderId: "86324973580",
  appId: "1:86324973580:web:3968684a8c6c7243e45e29",
  measurementId: "G-Y81012SWG8"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

// ================================================================
// 1. NGÂN HÀNG CÂU HỎI
// ================================================================
const mcqPool = [
    { id: "p1", tag: "Phát âm 'o'", q: "Choose the word whose underlined part is pronounced differently:", options: {A: "h<u>o</u>me", B: "<u>o</u>pen", C: "g<u>o</u>ing", D: "d<u>o</u>"}, correct: "D", explain: "'do' là /u:/, còn lại là /əʊ/." },
    { id: "p2", tag: "Phát âm 'u'", q: "Choose the word whose underlined part is pronounced differently:", options: {A: "st<u>u</u>dy", B: "s<u>u</u>bject", C: "r<u>u</u>bber", D: "calc<u>u</u>lator"}, correct: "D", explain: "'calculator' là /ju:/, còn lại là /ʌ/." },
    { id: "p3", tag: "Phát âm đuôi 's'", q: "Choose the word whose underlined part is pronounced differently:", options: {A: "lamp<u>s</u>", B: "sink<u>s</u>", C: "book<u>s</u>", D: "pen<u>s</u>"}, correct: "D", explain: "'pens' là /z/, còn lại là /s/." },
    { id: "p4", tag: "Phát âm đuôi 'es'", q: "Choose the word whose underlined part is pronounced differently:", options: {A: "wash<u>es</u>", B: "teach<u>es</u>", C: "lik<u>e</u>s", D: "hous<u>es</u>"}, correct: "C", explain: "'likes' là /s/, còn lại là /iz/." },
    { id: "p5", tag: "Phát âm 'b/p'", q: "Choose the word whose underlined part is pronounced differently:", options: {A: "<u>b</u>ig", B: "<u>b</u>ook", C: "<u>p</u>icnic", D: "<u>b</u>rown"}, correct: "C", explain: "'picnic' là /p/, còn lại là /b/." },
    { id: "p7", tag: "Phát âm 'i'", q: "Choose the word whose underlined part is pronounced differently:", options: {A: "exc<u>i</u>ting", B: "l<u>i</u>fe", C: "w<u>i</u>de", D: "qu<u>i</u>et"}, correct: "A", explain: "'exciting' trọng âm 2, âm i đầu là /ɪ/, các từ còn lại là /ai/." },
    { id: "g1", tag: "Unit 1", q: "We often ______ judo in the gym.", options: {A: "play", B: "do", C: "have", D: "study"}, correct: "B", explain: "Do judo (võ thuật dùng 'do')." },
    { id: "g2", tag: "Unit 1", q: "Listen! They ______ the piano upstairs.", options: {A: "play", B: "played", C: "are playing", D: "plays"}, correct: "C", explain: "Dấu hiệu 'Listen!' -> Hiện tại tiếp diễn." },
    { id: "g3", tag: "Unit 1", q: "My brother ______ to school by bus every day.", options: {A: "go", B: "goes", C: "going", D: "is going"}, correct: "B", explain: "'Every day' -> Hiện tại đơn, brother số ít -> goes." },
    { id: "g4", tag: "Unit 1", q: "We need a ______ to calculate numbers.", options: {A: "ruler", B: "compass", C: "calculator", D: "dictionary"}, correct: "C", explain: "Tính toán số liệu -> Calculator." },
    { id: "g5", tag: "Unit 2", q: "The cat is hiding ______ the sofa.", options: {A: "on", B: "between", C: "behind", D: "in front"}, correct: "C", explain: "Trốn (hiding) thì thường ở sau (behind)." },
    { id: "g6", tag: "Unit 2", q: "There ______ two bedrooms in my house.", options: {A: "is", B: "are", C: "be", D: "am"}, correct: "B", explain: "Two bedrooms (số nhiều) -> There are." },
    { id: "g9", tag: "Unit 3", q: "She has ______ hair.", options: {A: "long black", B: "black long", C: "long black curly", D: "curly long black"}, correct: "A", explain: "Kích thước trước màu sắc (Long -> Black)." },
    { id: "g10", tag: "Unit 3", q: "Please be ______! The baby is sleeping.", options: {A: "active", B: "confident", C: "quiet", D: "funny"}, correct: "C", explain: "Bé đang ngủ -> Phải yên lặng (quiet)." },
    { id: "g13", tag: "Unit 4", q: "The streets in the city are ______ than in the country.", options: {A: "noisy", B: "noisier", C: "more noisy", D: "noisiest"}, correct: "B", explain: "Noisy -> Noisier (Tính từ 2 âm tiết tận cùng 'y')." },
    { id: "g14", tag: "Unit 4", q: "Living in a city is ______ than living in a village.", options: {A: "excited", B: "more exciting", C: "excitinger", D: "exciting"}, correct: "B", explain: "Exciting là tính từ dài -> more exciting." },
    { id: "g17", tag: "Unit 5", q: "You ______ throw trash on the street.", options: {A: "must", B: "mustn't", C: "should", D: "can"}, correct: "B", explain: "Cấm xả rác -> mustn't." },
    { id: "g18", tag: "Unit 5", q: "Fansipan is the ______ mountain in Vietnam.", options: {A: "high", B: "higher", C: "highest", D: "most high"}, correct: "C", explain: "So sánh nhất: the highest." },
    { id: "g22", tag: "Unit 6", q: "We ______ decorate our house before Tet.", options: {A: "should", B: "shouldn't", C: "mustn't", D: "don't"}, correct: "A", explain: "Nên trang trí nhà -> should." },
    { id: "g24", tag: "Unit 6", q: "At Tet, people often buy ______ blossoms.", options: {A: "apple", B: "peach", C: "lemon", D: "orange"}, correct: "B", explain: "Peach blossoms (Hoa đào)." },
    { id: "d1", tag: "Dialogue", q: "Nam: 'How about going to the cinema?' - Lan: '______'", options: {A: "Yes, I do.", B: "Great idea!", C: "You're welcome.", D: "No, thanks."}, correct: "B", explain: "Đáp lại lời gợi ý -> Great idea!" },
    { id: "d2", tag: "Dialogue", q: "A: 'Excuse me, could you tell me the way to the post office?' - B: '______'", options: {A: "Go straight and turn left.", B: "It's nice.", C: "I see.", D: "Yes, I could."}, correct: "A", explain: "Chỉ đường -> Go straight..." }
];

const dragDropPool = [
    { id: "dd1", words: ["My", "new", "school", "is", "big", "and", "modern"], correct: ["My new school is big and modern", "My new school is modern and big"], explain: "Câu miêu tả trường học (Unit 1)." },
    { id: "dd2", words: ["There", "is", "a", "big", "garden", "behind", "the", "house"], correct: ["There is a big garden behind the house"], explain: "Cấu trúc There is + giới từ (Unit 2)." },
    { id: "dd3", words: ["What", "is", "your", "favourite", "subject", "at", "school"], correct: ["What is your favourite subject at school"], explain: "Câu hỏi về môn học yêu thích (Unit 1)." },
    { id: "dd4", words: ["My", "best", "friend", "has", "short", "curly", "hair"], correct: ["My best friend has short curly hair", "My best friend has curly short hair"], explain: "Miêu tả ngoại hình (Unit 3)." },
    { id: "dd5", words: ["We", "are", "having", "a", "picnic", "in", "the", "park"], correct: ["We are having a picnic in the park"], explain: "Thì hiện tại tiếp diễn (Unit 3)." },
    { id: "dd6", words: ["Living", "in", "the", "country", "is", "peaceful"], correct: ["Living in the country is peaceful"], explain: "Danh động từ làm chủ ngữ." },
    { id: "dd7", words: ["Hoi An", "is", "more", "historic", "than", "Ha Noi"], correct: ["Hoi An is more historic than Ha Noi"], explain: "So sánh hơn tính từ dài (Unit 4)." },
    { id: "dd8", words: ["You", "must", "arrive", "on", "time", "for", "class"], correct: ["You must arrive on time for class"], explain: "Modal verb 'must' (Unit 5)." },
    { id: "dd9", words: ["We", "should", "decorate", "our", "house", "before", "Tet"], correct: ["We should decorate our house before Tet"], explain: "Lời khuyên 'should' (Unit 6)." },
    { id: "dd10", words: ["How", "much", "sugar", "do", "you", "need"], correct: ["How much sugar do you need"], explain: "Câu hỏi lượng từ không đếm được (Unit 5)." }
];

// Biến lưu trữ quiz hiện tại
let currentMCQ = [];
let currentDragDrop = [];
let userAnswersMCQ = {};
let userAnswersDragDrop = {}; 

// Hàm trộn mảng
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Hàm khởi tạo Quiz
function initQuiz() {
    // Random 20 MCQ và 10 DragDrop (Nếu pool ít hơn thì lấy hết)
    const shuffledMCQ = shuffleArray([...mcqPool]);
    currentMCQ = shuffledMCQ.slice(0, 20); 

    const shuffledDD = shuffleArray([...dragDropPool]);
    currentDragDrop = shuffledDD.slice(0, 10); 

    renderQuiz();
}

// Hàm hiển thị Quiz ra màn hình
function renderQuiz() {
    const quizForm = document.getElementById("quizForm");
    quizForm.innerHTML = ""; 

    // --- PHẦN 1: TRẮC NGHIỆM ---
    const mcqTitle = document.createElement("h2");
    mcqTitle.innerText = "PHẦN 1: TRẮC NGHIỆM (20 CÂU)";
    quizForm.appendChild(mcqTitle);

    currentMCQ.forEach((item, index) => {
        const qDiv = document.createElement("div");
        qDiv.className = "question";
        qDiv.id = `q-${item.id}`;

        let html = `<p>Câu ${index + 1}: ${item.q}</p>`;
        
        for (const [key, value] of Object.entries(item.options)) {
            html += `
                <div class="option">
                    <label>
                        <input type="radio" name="${item.id}" value="${key}" onchange="saveMCQAnswer('${item.id}', '${key}')">
                        ${value}
                    </label>
                </div>
            `;
        }
        html += `<div id="explain-${item.id}" class="explain-text" style="display:none;"></div>`;
        qDiv.innerHTML = html;
        quizForm.appendChild(qDiv);
    });

    // --- PHẦN 2: SẮP XẾP CÂU ---
    const ddTitle = document.createElement("h2");
    ddTitle.innerText = "PHẦN 2: SẮP XẾP CÂU (10 CÂU)";
    ddTitle.style.marginTop = "40px";
    quizForm.appendChild(ddTitle);

    currentDragDrop.forEach((item, index) => {
        const ddDiv = document.createElement("div");
        ddDiv.className = "drag-container";
        ddDiv.id = `dd-${item.id}`;

        const shuffledWords = shuffleArray([...item.words]);
        userAnswersDragDrop[item.id] = []; 

        ddDiv.innerHTML = `
            <p style="font-weight:bold; color:#d32f2f;">Câu ${index + 1}: Sắp xếp các từ sau thành câu hoàn chỉnh.</p>
            <div class="sentence-area" id="zone-${item.id}" onclick="returnWord('${item.id}')">
                <span style="color:#999; font-style:italic; pointer-events:none;">(Nhấn vào từ bên dưới để chọn)</span>
            </div>
            <div class="word-bank" id="bank-${item.id}">
                ${shuffledWords.map((word, i) => `<span class="word-chip" id="word-${item.id}-${i}" onclick="selectWord('${item.id}', '${word.replace(/'/g, "\\'")}', 'word-${item.id}-${i}')">${word}</span>`).join('')}
            </div>
            <div id="dd-result-${item.id}" class="dd-result"></div>
        `;
        quizForm.appendChild(ddDiv);
    });
}

function saveMCQAnswer(qId, value) {
    userAnswersMCQ[qId] = value;
}

function selectWord(qId, word, elementId) {
    const zone = document.getElementById(`zone-${qId}`);
    const chip = document.getElementById(elementId);
    
    chip.style.visibility = "hidden"; 
    chip.style.display = "none";

    if (userAnswersDragDrop[qId].length === 0) {
        zone.innerHTML = "";
    }

    const newChip = document.createElement("span");
    newChip.className = "word-chip";
    newChip.innerText = word;
    newChip.onclick = function() {
        returnWordToBank(qId, word, elementId, newChip);
    };
    zone.appendChild(newChip);
    userAnswersDragDrop[qId].push(word);
}

function returnWordToBank(qId, word, originalElementId, zoneChipElement) {
    zoneChipElement.remove();
    const originalChip = document.getElementById(originalElementId);
    originalChip.style.display = "inline-block";
    originalChip.style.visibility = "visible";

    const index = userAnswersDragDrop[qId].lastIndexOf(word);
    if (index > -1) {
        userAnswersDragDrop[qId].splice(index, 1);
    }
    const zone = document.getElementById(`zone-${qId}`);
    if (userAnswersDragDrop[qId].length === 0) {
        zone.innerHTML = '<span style="color:#999; font-style:italic; pointer-events:none;">(Nhấn vào từ bên dưới để chọn)</span>';
    }
}

// --- NỘP BÀI ---
function submitQuiz() {
    const studentName = document.getElementById("studentName").value;
    if (!studentName) {
        alert("Bạn chưa nhập tên kìa! 🧧");
        return;
    }

    let scoreMCQ = 0;
    let scoreDD = 0;
    let examDetails = [];
    let detailRows = "";

    // Chấm MCQ
    currentMCQ.forEach((item) => {
        const userAnsKey = userAnswersMCQ[item.id];
        const userAnsText = userAnsKey ? item.options[userAnsKey] : "Chưa chọn";
        const correctText = item.options[item.correct];
        const isCorrect = userAnsKey === item.correct;
        
        examDetails.push({
            type: "MCQ",
            question: item.q,
            userAnswer: userAnsText,
            correctAnswer: correctText,
            explanation: item.explain,
            isCorrect: isCorrect
        });

        const qDiv = document.getElementById(`q-${item.id}`);
        const explainDiv = document.getElementById(`explain-${item.id}`);
        if (isCorrect) {
            scoreMCQ++;
            qDiv.classList.add("correct-answer");
            explainDiv.innerHTML = `✅ Chính xác! ${item.explain}`;
        } else {
            qDiv.classList.add("wrong-answer");
            explainDiv.innerHTML = `❌ Sai rồi. Đáp án đúng là <strong>${item.correct}</strong>. <br> <em>Giải thích: ${item.explain}</em>`;
        }
        explainDiv.style.display = "block";
        explainDiv.style.color = isCorrect ? "green" : "#d32f2f";

        const rowClass = isCorrect ? "row-correct" : "row-wrong";
        const icon = isCorrect ? "✅" : "❌";
        detailRows += `<tr class="${rowClass}"><td>${item.q}</td><td>${userAnsText} ${icon}</td><td>${correctText}</td><td>${item.explain}</td></tr>`;
    });

    // Chấm Sắp xếp câu
    currentDragDrop.forEach(item => {
        const userSentence = userAnswersDragDrop[item.id] ? userAnswersDragDrop[item.id].join(" ") : "";
        const isCorrect = item.correct.includes(userSentence.trim());
        const displayCorrect = item.correct.join("<br>HOẶC<br>");
        
        examDetails.push({
            type: "DragDrop",
            question: "Sắp xếp: " + item.words.join(", "),
            userAnswer: userSentence || "Chưa làm",
            correctAnswer: displayCorrect,
            explanation: item.explain,
            isCorrect: isCorrect
        });

        const resultDiv = document.getElementById(`dd-result-${item.id}`);
        resultDiv.style.display = "block";
        if (isCorrect) {
            scoreDD++;
            resultDiv.style.backgroundColor = "#c8e6c9";
            resultDiv.style.borderColor = "#2e7d32";
            resultDiv.innerHTML = `✅ <strong>Chính xác!</strong><br>${userSentence}`;
        } else {
            resultDiv.style.backgroundColor = "#ffcdd2";
            resultDiv.style.borderColor = "#c62828";
            resultDiv.innerHTML = `❌ <strong>Chưa đúng.</strong><br>Câu của bạn: ${userSentence}<br>Đáp án đúng: <strong>${item.correct[0]}</strong><br><em>${item.explain}</em>`;
        }

        const rowClass = isCorrect ? "row-correct" : "row-wrong";
        const icon = isCorrect ? "✅" : "❌";
        detailRows += `<tr class="${rowClass}"><td>Sắp xếp: ${item.words.join(", ")}</td><td>${userSentence || "Chưa làm"} ${icon}</td><td>${displayCorrect}</td><td>${item.explain}</td></tr>`;
    });

    const totalScore = scoreMCQ + scoreDD;
    const totalQuestions = 30;

    const resultDiv = document.getElementById("result");
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
        <h3>🎉 Kết Quả Của ${studentName} 🎉</h3>
        <p>Trắc nghiệm: ${scoreMCQ}/20</p>
        <p>Sắp xếp câu: ${scoreDD}/10</p>
        <h2 style="color: #d32f2f; font-size: 24px;">TỔNG ĐIỂM: ${totalScore}/${totalQuestions}</h2>
        <hr style="border: 1px dashed #d32f2f; margin: 20px 0;">
        <h3>📜 Chi Tiết Bài Làm Vừa Xong</h3>
        <table class="detail-table" style="width: 100%; border-collapse: collapse;">
            <thead><tr style="background-color: #ffcc80;"><th style="padding:10px; border:1px solid #ddd;">Câu hỏi</th><th style="padding:10px; border:1px solid #ddd;">Bạn chọn</th><th style="padding:10px; border:1px solid #ddd;">Đáp án đúng</th><th style="padding:10px; border:1px solid #ddd;">Ghi chú</th></tr></thead>
            <tbody>${detailRows}</tbody>
        </table>
    `;
    
    resultDiv.scrollIntoView({ behavior: 'smooth' });
    document.getElementById("submitBtn").style.display = "none";

    // Gửi lên Firebase kèm chi tiết
    saveHistoryToFirebase(studentName, totalScore, totalQuestions, examDetails);
}

function saveHistoryToFirebase(name, score, total, details) {
    db.collection("exam_history").add({
        name: name,
        score: score,
        total: total,
        details: details, 
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
        console.log("Đã lưu lịch sử kèm chi tiết");
        loadHistory(); 
    }).catch((error) => console.error("Lỗi lưu history: ", error));
}

function loadHistory() {
    const historyList = document.getElementById("history-list");
    if(!historyList) return;
    
    db.collection("exam_history").orderBy("timestamp", "desc").limit(10).get().then((querySnapshot) => {
        let html = "<ul>";
        querySnapshot.forEach((doc) => {
            const d = doc.data();
            const date = d.timestamp ? new Date(d.timestamp.seconds * 1000).toLocaleString('vi-VN') : "Vừa xong";
            // Nút xem chi tiết gọi hàm openDetailModal
            html += `
                <li style="margin-bottom: 8px;">
                    <strong>${d.name}</strong>: ${d.score}/${d.total} (${date})
                    <button class="view-detail-btn" onclick="openDetailModal('${doc.id}')" style="background:#2196F3; color:white; border:none; padding:5px 10px; cursor:pointer; margin-left:10px; border-radius:4px;">Xem chi tiết</button>
                </li>`;
        });
        html += "</ul>";
        historyList.innerHTML = html;
    });
}

// Hàm mở Modal và hiển thị chi tiết từ Firebase
function openDetailModal(docId) {
    const modal = document.getElementById("historyModal");
    const modalBody = document.getElementById("modal-body");

    // Kiểm tra xem Modal có tồn tại trong HTML không
    if (!modal || !modalBody) {
        alert("LỖI: Không tìm thấy khung Modal trong HTML. Bạn hãy kiểm tra lại BƯỚC 1 trong hướng dẫn.");
        return;
    }

    modalBody.innerHTML = "Đang tải dữ liệu...";
    modal.style.display = "block"; // Hiện khung trước

    db.collection("exam_history").doc(docId).get().then((doc) => {
        if (doc.exists) {
            const data = doc.data();
            showModalContent(data);
        } else {
            modalBody.innerHTML = "Không tìm thấy bài làm này.";
        }
    }).catch(err => {
        console.error(err);
        modalBody.innerHTML = "Lỗi khi tải: " + err.message;
    });
}

function showModalContent(data) {
    const modalBody = document.getElementById("modal-body");
    
    // Kiểm tra nếu bài làm CŨ (không có trường details)
    if (!data.details || !Array.isArray(data.details)) {
        modalBody.innerHTML = `
            <h3 style="color:red">⚠️ Dữ liệu không khả dụng</h3>
            <p>Bài làm này thuộc phiên bản cũ nên chưa được lưu chi tiết từng câu.</p>
            <p><strong>Học sinh:</strong> ${data.name}</p>
            <p><strong>Điểm số:</strong> ${data.score}/${data.total}</p>
            <p><em>Hãy làm một bài kiểm tra mới để xem được chi tiết nhé!</em></p>
        `;
        return;
    }

    let rows = "";
    data.details.forEach(item => {
        const rowClass = item.isCorrect ? "row-correct" : "row-wrong";
        const icon = item.isCorrect ? "✅" : "❌";
        
        rows += `
            <tr class="${rowClass}">
                <td style="padding:8px; border:1px solid #ddd;">${item.question}</td>
                <td style="padding:8px; border:1px solid #ddd;">${item.userAnswer} ${icon}</td>
                <td style="padding:8px; border:1px solid #ddd;">${item.correctAnswer}</td>
                <td style="padding:8px; border:1px solid #ddd;">${item.explanation}</td>
            </tr>
        `;
    });

    modalBody.innerHTML = `
        <h3>Học sinh: ${data.name} - Điểm: ${data.score}/${data.total}</h3>
        <div style="overflow-x:auto; max-height: 400px; overflow-y: auto;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <thead>
                    <tr style="background-color: #ffcc80;">
                        <th style="padding:8px; border:1px solid #ddd;">Câu hỏi</th>
                        <th style="padding:8px; border:1px solid #ddd;">Bạn chọn</th>
                        <th style="padding:8px; border:1px solid #ddd;">Đáp án đúng</th>
                        <th style="padding:8px; border:1px solid #ddd;">Giải thích</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
    `;
}

function closeModal() {
    document.getElementById("historyModal").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("historyModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

window.onload = function() {
    initQuiz();
    loadHistory();
};