// タイピング風エフェクトのロジック
const textToType = "Hello, I'm a Student at ZEN University.";
const typingElement = document.getElementById("typing-text");
let charIndex = 0;

function typeWriter() {
    if (charIndex < textToType.length) {
        typingElement.innerHTML += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 100); // 100msごとに次の文字を表示
    } else {
        // タイピング完了後、カーソル点滅用クラスを追加（CSSで装飾する場合など）
        typingElement.style.borderRight = "none";
    }
}

// ページ読み込み完了時に実行
window.onload = typeWriter;

// スクロール時のフェードインアニメーション（追加の工夫）
const cards = document.querySelectorAll('.card');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

// 初期スタイル設定と監視開始
cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(card);
});