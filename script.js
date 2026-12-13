
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editIndex = -1;

const form = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");
const search = document.getElementById("search");

function displayContacts(list = contacts) {
    contactList.innerHTML = "";

    list.forEach((contact) => {
        const index = contacts.indexOf(contact);

        contactList.innerHTML += `
            <div class="contact">
                <h3>${contact.name}</h3>
                <p>Email: ${contact.email}</p>
                <p>Phone: ${contact.phone}</p>
                <button onclick="editContact(${index})">Edit</button>
                <button onclick="deleteContact(${index})">Delete</button>
            </div>
        `;
    });
}

function saveContacts() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
    displayContacts();
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const contact = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value
    };

    if (editIndex === -1) {
        contacts.push(contact);
    } else {
        contacts[editIndex] = contact;
        editIndex = -1;
    }

    form.reset();
    saveContacts();
});

function editContact(index) {
    const contact = contacts[index];

    document.getElementById("name").value = contact.name;
    document.getElementById("email").value = contact.email;
    document.getElementById("phone").value = contact.phone;

    editIndex = index;
}

function deleteContact(index) {
    if (confirm("Delete this contact?")) {
        contacts.splice(index, 1);
        saveContacts();
    }
}

search.addEventListener("input", function() {
    const value = search.value.toLowerCase();

    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(value) ||
        contact.email.toLowerCase().includes(value)
    );

    displayContacts(filtered);
});

displayContacts();
