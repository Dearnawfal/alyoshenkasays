// 密码功能简化版 - 确保能正常工作

// 重写createPasswordToggle函数，防止它抛出错误
window.createPasswordToggle = function() {
    console.log('createPasswordToggle function called, but it has been overridden to prevent errors');
};

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM加载完成，初始化密码功能');
    
    // 获取DOM元素
    const loginContainer = document.getElementById('login-container');
    const passwordForm = document.getElementById('password-form');
    const passwordInput = document.getElementById('password');
    const contentContainer = document.getElementById('content-container');
    const errorMessage = document.getElementById('error-message');
    
    // 检查所有必要的DOM元素是否存在
    if (!loginContainer) console.error('loginContainer not found');
    if (!passwordForm) console.error('passwordForm not found');
    if (!passwordInput) console.error('passwordInput not found');
    if (!contentContainer) console.error('contentContainer not found');
    if (!errorMessage) console.error('errorMessage not found');
    
    // 密码映射对象
    const passwordMap = {
        'wxy': 'content-4',
        'zqx': 'content-6',
        'xwr': 'content-5',
        'cjm': 'content-7',
        'sqm': 'content-8',
        'lwr': 'content-9',
        'fyr': 'content-10',
        'lsm': 'content-11',
        'tsz': 'content-12'
    };
    
    // 密码表单提交事件
    console.log('添加密码表单提交事件监听器');
    passwordForm.addEventListener('submit', function(e) {
        console.log('密码表单提交事件被触发');
        e.preventDefault();
        console.log('阻止默认提交行为');
        const password = passwordInput.value.trim();
        console.log('获取密码输入值：', password);
        console.log('密码长度：', password.length);
        console.log('密码类型：', typeof password);
        
        // 检查密码是否在映射中
        if (password in passwordMap) {
            const contentId = passwordMap[password];
            console.log(`密码正确，显示${contentId}`);
            
            // 隐藏登录容器
            loginContainer.classList.add('hidden');
            
            // 显示内容容器
            contentContainer.classList.remove('hidden');
            
            // 显示对应的内容模块，隐藏其他所有内容模块
            const allContentModules = document.querySelectorAll('.content-module');
            console.log('找到的内容模块数量：', allContentModules.length);
            allContentModules.forEach(module => {
                module.classList.add('hidden');
            });
            
            // 显示对应的内容模块
            const contentModule = document.getElementById(contentId);
            if (contentModule) {
                console.log(`找到${contentId}，移除hidden类`);
                contentModule.classList.remove('hidden');
                console.log(`${contentId}显示成功`);
            } else {
                console.error(`${contentId}未找到`);
            }
        } else {
            console.log('密码错误，显示错误信息');
            errorMessage.textContent = 'Incorrect password. Please try again.';
            errorMessage.classList.remove('hidden');
        }
    });
    
    // 返回按钮事件 - 使用事件委托处理所有返回按钮
    document.addEventListener('click', function(e) {
        if (e.target.closest('.back-btn')) {
            console.log('返回按钮被点击，显示登录界面');
            
            // 隐藏内容容器
            contentContainer.classList.add('hidden');
            
            // 显示登录容器
            loginContainer.classList.remove('hidden');
            
            // 重置错误信息
            errorMessage.textContent = '';
            errorMessage.classList.add('hidden');
        }
    });
});
