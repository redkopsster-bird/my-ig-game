document.getElementById('start-btn').addEventListener('click', function() {
    const answers = [
        'รักสิ! 💕💕 คลิกแชร์เพื่อบอกรักเพื่อน!',
        'นิดนึงนะ 😏 ก็พอได้อยู่',
        'รักมากกกก ❤️❤️ อยากเจอทุกวันเด้อ',
        '555 friend Zone 😜',
        'รักสุดหัวใจเลยยย 😍 อย่าหายไปไหนนะ'
        'รักที่สุด 😍 ขาดเธอไม่ได้'
    ];
    const randomAnswer = answers[Math.floor(Math.random() * answers.length)];
    document.getElementById('answer').innerHTML = randomAnswer;
    document.getElementById('answer').style.display = 'block';
    document.getElementById('start-btn').style.display = 'none';
});
