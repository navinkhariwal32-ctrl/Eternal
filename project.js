
const form = document.getElementById("donationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const item = document.getElementById("item").value;

    const response = document.getElementById("response");

    response.textContent =
        `Thank you ${name}! Your interest in donating ${item} has been received.`;

    response.style.color = "green";

    console.log("Donation Interest:", {
        name: name,
        email: email,
        item: item
    });

    form.reset();
});
