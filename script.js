document.addEventListener("DOMContentLoaded", () => {
    // Fetch the data from the JSON file
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            // 1. Populate the basic info
            document.getElementById('name').textContent = data.basics.name;
            document.getElementById('title').textContent = data.basics.title;
            document.getElementById('summary').textContent = data.basics.summary;
            document.getElementById('location').textContent = data.basics.location;
            
            // Set up clickable email and phone links
            const emailLink = document.getElementById('email-link');
            emailLink.textContent = data.basics.email;
            emailLink.href = `mailto:${data.basics.email}`;
            
            const phoneLink = document.getElementById('phone-link');
            phoneLink.textContent = data.basics.phone;
            phoneLink.href = `tel:${data.basics.phone}`;

            // 2. Populate the experience list dynamically
            const expContainer = document.getElementById('experience-list');
            data.experience.forEach(job => {
                const jobCard = document.createElement('div');
                jobCard.className = 'job-card';
                jobCard.innerHTML = `
                    <h3>${job.role} <span class="company-name">at ${job.company}</span></h3>
                    <span class="duration">${job.duration}</span>
                    <p>${job.description}</p>
                `;
                expContainer.appendChild(jobCard);
            });

            // 3. Populate Skills
            const skillsContainer = document.getElementById('skills-list');
            data.skills.forEach(skill => {
                const li = document.createElement('li');
                li.textContent = skill;
                skillsContainer.appendChild(li);
            });

            // 4. Populate Certifications
            const certsContainer = document.getElementById('certifications-list');
            data.certifications.forEach(cert => {
                const li = document.createElement('li');
                li.textContent = cert;
                certsContainer.appendChild(li);
            });
        })
        .catch(error => console.error('Error loading the data:', error));
});