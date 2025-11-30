// 空的script.js文件，用于防止浏览器错误
// 重写createPasswordToggle函数，防止它抛出错误
function createPasswordToggle() {
    console.log('createPasswordToggle function called, but it has been overridden to prevent errors');
}

// 确保在DOM加载完成后不会抛出错误
document.addEventListener('DOMContentLoaded', function() {
    console.log('script.js loaded, but all functions are overridden to prevent errors');
});
