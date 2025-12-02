function validateForm(){
            let username = document.getElementById("username").value;
            let password = document.getElementById("password").value;
            let email = document.getElementById("email").value;
            let phone = document.getElementById("phone").value;
            // Username validaton - only alphabets & max 10 characters
            let namepattern = /^[A-Za-z ]{1,30}$/;
            if(!namepattern.test(username)){
                alert("Username should contain only alphabets and max 30 characters!");
                return false;
            }
            // Password validation - max 8 characters
            if(password.length > 8){
                alert("Password must not exceed 8 characters!");
                return false;
            }
            // Email validation - Basic email format
            let emailpattern = /^[^ ]+[^ ]+\.[a-z]{2,3}$/;
            if(!emailpattern.test(email)){
                alert("Please enter a valid email address!")
                return false;
            }    
            
            // Phone number validation - only digits & exactly 10 numbers
            let phonepattern = /^[0-9]{10}$/;
            if(!phonepattern.test(phone)){
                alert("Phone number must contain exactly 10 digits!");
                return false;
            }
            alert("Registration Completed Successfully");
            return false;    

        }