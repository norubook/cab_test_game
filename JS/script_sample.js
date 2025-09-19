// クイズの問題、選択肢、正解のデータ
const quizData = [
    {
        question: "日本の首都は次のうちどれですか？",
        options: ["大阪", "京都", "東京", "福岡"],
        answer: "東京"
    },
    {
        question: "世界で最も高い山は何ですか？",
        options: ["K2", "カンチェンジュンガ", "エベレスト", "マカルー"],
        answer: "エベレスト"
    },
    {
        question: "HTMLは何の略ですか？",
        options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink and Text Markup Language"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "JavaScriptがリリースされた年はいつですか？",
        options: ["1995年", "1999年", "2005年", "2010年"],
        answer: "1995年"
    }
];

// HTMLの要素を取得
const quizContainer = document.getElementById('quiz');
const questionEl = document.getElementById('question');
const optionsListEl = document.getElementById('options-list');
const submitBtn = document.getElementById('submit');

let currentQuiz = 0; // 現在の問題番号
let score = 0; // 現在のスコア
let selectedOption = null; // 選択された選択肢

// クイズを読み込んで表示する関数
function loadQuiz() {
    // 選択状態をリセット
    deselectOptions();

    const currentQuizData = quizData[currentQuiz];

    questionEl.innerText = currentQuizData.question;
    
    // 選択肢をHTMLにセット
    optionsListEl.innerHTML = ""; // 一旦中身を空にする
    currentQuizData.options.forEach(optionText => {
        const li = document.createElement('li');
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('option');
        button.addEventListener('click', () => {
            deselectOptions(); // 他の選択肢の選択を解除
            button.classList.add('selected'); // クリックしたものを選択状態に
            selectedOption = button.innerText;
        });
        li.appendChild(button);
        optionsListEl.appendChild(li);
    });
}

// 選択肢の選択状態を解除する関数
function deselectOptions() {
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.classList.remove('selected');
    });
    selectedOption = null;
}

// 最初のクイズを読み込む
loadQuiz();

// 「次へ」ボタンがクリックされたときの処理
submitBtn.addEventListener('click', () => {
    if (selectedOption) {
        // 正解かどうかをチェック
        if (selectedOption === quizData[currentQuiz].answer) {
            score++;
        }

        currentQuiz++; // 次の問題へ

        // 次の問題があれば表示、なければ結果を表示
        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            // 結果表示
            quizContainer.innerHTML = `
                <h2>クイズ終了！</h2>
                <p>あなたは ${quizData.length} 問中 ${score} 問正解しました。</p>
                <button onclick="location.reload()">もう一度挑戦する</button>
            `;
        }
    } else {
        alert("選択肢を選んでください。");
    }
});