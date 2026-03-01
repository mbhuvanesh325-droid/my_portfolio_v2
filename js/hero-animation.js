// ============================================
// Hero Section Animation - Content Transition (Loop)
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    const heroGreeting = document.querySelector('.hero-greeting');
    const heroName = document.querySelector('.hero-name');
    const heroProfession = document.querySelector('.hero-profession');
    const profileImage = document.getElementById('profileImage');
    const profileContainer = document.getElementById('profileContainer');

    if (!heroGreeting || !heroName || !heroProfession) return;

    // Define the sequence of states
    const states = [
        {
            greeting: 'HELLO!',
            name: 'I\'m <span class="name-highlight">Bhuvanesh M</span>',
            profession: 'UI/UX Designer',
            image: 'assets/images/profile/profile-2.png',
            moveUp: false
        },
        {
            greeting: 'Hello!',
            name: 'I\'m a UI/UX designer',
            profession: 'based in Chennai.',
            image: 'assets/images/profile/profile-3.png',
            moveUp: true
        }
    ];

    let currentStateIndex = 0; // Start with the first state

    function performTransition() {
        // Increment state index
        currentStateIndex = (currentStateIndex + 1) % states.length;
        const nextState = states[currentStateIndex];

        // Add fade-out class to text and image
        heroGreeting.classList.add('fade-out');
        heroName.classList.add('fade-out');
        heroProfession.classList.add('fade-out');
        if (profileImage) {
            profileImage.classList.add('fade-out');
        }

        // After fade-out animation completes, change content and image
        setTimeout(function () {
            heroGreeting.textContent = nextState.greeting;
            heroName.innerHTML = nextState.name;
            heroProfession.textContent = nextState.profession;

            // Change image and toggle move-up class
            if (profileImage) {
                profileImage.src = nextState.image;
                if (nextState.moveUp) {
                    profileContainer.classList.add('image-moved-up');
                } else {
                    profileContainer.classList.remove('image-moved-up');
                }
            }

            // Remove fade-out and add fade-in
            heroGreeting.classList.remove('fade-out');
            heroName.classList.remove('fade-out');
            heroProfession.classList.remove('fade-out');
            if (profileImage) {
                profileImage.classList.remove('fade-out');
            }

            heroGreeting.classList.add('fade-in-content');
            heroName.classList.add('fade-in-content');
            heroProfession.classList.add('fade-in-content');
            if (profileImage) {
                profileImage.classList.add('fade-in-content');
            }

            // Remove fade-in class after animation
            setTimeout(function () {
                heroGreeting.classList.remove('fade-in-content');
                heroName.classList.remove('fade-in-content');
                heroProfession.classList.remove('fade-in-content');
                if (profileImage) {
                    profileImage.classList.remove('fade-in-content');
                }

                // Loop back after 4 seconds
                setTimeout(performTransition, 4000);
            }, 800);
        }, 500); // Wait for fade-out to complete
    }

    // Start the loop after 4 seconds
    setTimeout(performTransition, 4000);
});
