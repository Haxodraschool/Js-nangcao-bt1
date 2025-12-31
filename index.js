// Drum Kit JavaScript

// Mapping phím với âm thanh tương ứng
const keyToSound = {
    'w': 'sounds/tom-1.mp3',
    'a': 'sounds/tom-2.mp3',
    's': 'sounds/tom-3.mp3',
    'd': 'sounds/tom-4.mp3',
    'j': 'sounds/snare.mp3',
    'k': 'sounds/crash.mp3',
    'l': 'sounds/kick-bass.mp3'
};

// Hàm phát âm thanh theo phím
function playSound(key) {
    const soundFile = keyToSound[key];
    if (soundFile) {
        const audio = new Audio(soundFile);
        audio.play();
    }
}

// Hàm thêm hiệu ứng animation khi nhấn
function buttonAnimation(key) {
    const button = document.querySelector('.' + key);
    if (button) {
        button.classList.add('pressed');
        setTimeout(() => {
            button.classList.remove('pressed');
        }, 100);
    }
}

// Thêm sự kiện click cho tất cả các nút drum
const drumButtons = document.querySelectorAll('.drum');
drumButtons.forEach(button => {
    button.addEventListener('click', function () {
        const buttonKey = this.innerHTML;
        playSound(buttonKey);
        buttonAnimation(buttonKey);
    });
});

// Thêm sự kiện keydown cho bàn phím
document.addEventListener('keydown', function (event) {
    const key = event.key.toLowerCase();
    if (keyToSound[key]) {
        playSound(key);
        buttonAnimation(key);
    }
});
