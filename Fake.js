const input = document.querySelector('input');
const button = document.querySelector('button');

button.addEventListener('click', async () => {
    const userInput = input.value.trim().toLowerCase();
    if (!userInput) {
        alert('Please enter a name or text.');
        return;
    }

    let gender = 'male';
    if (userInput.includes('woman') || userInput.includes('girl')) {
        gender = 'female';
    }

    try {
        const res = await axios.get(`https://randomuser.me/api/?gender=${gender}`);
        const user = res.data.results[0];

        const profileDiv = document.querySelector('#profile');
        profileDiv.innerHTML = `
            <h2>Fake Profile for "${userInput}"</h2>
            <img src="${user.picture.large}" alt="User Image">
            <p><strong>Name:</strong> ${user.name.title} ${user.name.first} ${user.name.last}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Gender:</strong> ${user.gender}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>DOB:</strong> ${new Date(user.dob.date).toLocaleDateString()}</p>
            <p><strong>Country:</strong> ${user.location.country}</p>
            <p><strong>City:</strong> ${user.location.city}</p>
        `;
    } catch (err) {
        console.error(err);
        alert('Failed to generate profile.');
    }
});
