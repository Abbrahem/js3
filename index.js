// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get references to DOM elements
    const dayInput = document.getElementById('dayInput');
    const getPlanBtn = document.getElementById('getPlanBtn');
    const messageDisplay = document.getElementById('messageDisplay');
    const dayButtons = document.querySelectorAll('.day-btn');
    
    // Function to get day plan message using switch statement
    function getDayPlan(day) {
        // Convert input to lowercase and trim for consistency
        const normalizedDay = day.trim();
        
        let message = '';
        let messageClass = '';
        
        // Use switch statement to handle different days
        switch (normalizedDay) {
            case 'الجمعة':
            case 'جمعة':
                message = "🎉 إنه يوم الجمعة، بارك الله في يومك!";
                messageClass = 'friday';
                break;
                
            case 'السبت':
            case 'سبت':
            case 'الأحد':
            case 'أحد':
                message = "🌟 أجواء نهاية الأسبوع! ابدأ أسبوعك بنشاط جديد.";
                messageClass = 'weekend';
                break;
                
            case 'الاثنين':
            case 'اثنين':
                message = "💪 الاثنين: هيا نبدأ الأسبوع بقوة!";
                messageClass = 'weekday';
                break;
                
            case 'الثلاثاء':
            case 'ثلاثاء':
                message = "🚀 الثلاثاء: وقت بناء الزخم وتحقيق التقدم!";
                messageClass = 'weekday';
                break;
                
            case 'الأربعاء':
            case 'أربعاء':
                message = "⚡ الأربعاء: قوة منتصف الأسبوع! أنت في منتصف الطريق!";
                messageClass = 'weekday';
                break;
                
            case 'الخميس':
            case 'خميس':
                message = "🌟 الخميس: أوشكت على الانتهاء! اختتم الأسبوع بتميز!";
                messageClass = 'weekday';
                break;
                
            default:
                message = `❓ "${normalizedDay}" ليس يوماً صحيحاً من أيام الأسبوع. يرجى إدخال يوم مثل الاثنين، الثلاثاء، إلخ.`;
                messageClass = 'weekday';
                break;
        }
        
        return { message, messageClass };
    }
    
    // Function to display the message
    function displayMessage(day) {
        const { message, messageClass } = getDayPlan(day);
        
        // Clear previous classes
        messageDisplay.className = 'message-display';
        
        // Set the message and add appropriate class
        messageDisplay.textContent = message;
        messageDisplay.classList.add('show', messageClass);
        
        // Scroll to message smoothly
        messageDisplay.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    // Function to clear the message
    function clearMessage() {
        messageDisplay.classList.remove('show');
    }
    
    // Event listener for the main button
    getPlanBtn.addEventListener('click', function() {
        const day = dayInput.value.trim();
        
        if (day === '') {
            alert('يرجى إدخال يوم من أيام الأسبوع!');
            dayInput.focus();
            return;
        }
        
        displayMessage(day);
    });
    
    // Event listener for Enter key in input field
    dayInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            getPlanBtn.click();
        }
    });
    
    // Clear message when user starts typing
    dayInput.addEventListener('input', function() {
        if (dayInput.value.trim() === '') {
            clearMessage();
        }
    });
    
    // Event listeners for quick select buttons
    dayButtons.forEach(button => {
        const day = button.getAttribute('data-day');
        
        // Add special styling for Friday and weekend buttons
        if (day === 'الجمعة') {
            button.classList.add('friday');
        } else if (day === 'السبت' || day === 'الأحد') {
            button.classList.add('weekend');
        }
        
        // Add click event listener
        button.addEventListener('click', function() {
            dayInput.value = day;
            displayMessage(day);
        });
    });
    
    // Focus on input field when page loads
    dayInput.focus();
});