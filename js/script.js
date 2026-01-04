const API = 'http://localhost:3000/contacts';
    let editingId = null;

    function loadContacts() {
      const search = document.getElementById('search').value.trim();
      let url = API;
      if (search) url += '?search=' + encodeURIComponent(search);
      fetch(url)
        .then(r => r.json())
        .then(data => {
          const tbody = document.getElementById('contacts');
          tbody.innerHTML = '';
          data.forEach(c => {
            tbody.innerHTML += `<tr>
              <td>${editingId === c.id ? `<input id='editName' value='${c.name}'>` : c.name}</td>
              <td>${editingId === c.id ? `<input id='editPhone' value='${c.phone}'>` : c.phone}</td>
              <td class='actions'>
                ${editingId === c.id ?
                  `<button onclick="saveEdit('${c.id}')">Save</button><button onclick="cancelEdit()">Cancel</button>` :
                  `<button onclick="startEdit('${c.id}','${c.name}','${c.phone}')">Edit</button><button onclick="deleteContact('${c.id}')">Delete</button>`}
              </td>
            </tr>`;
          });
        })
        .catch(err => {
        console.error('Error loading contacts:', err);
        alert('Failed to load contacts. Please try again later.');
        });
    }

    function addContact(e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone })
      })
      .then(r => r.json())
      .then(() => {
        document.getElementById('addForm').reset();
        loadContacts();
      });
    }

    function deleteContact(id) {
      if (!confirm('Delete this contact?')) return;
      fetch(API + '/' + id, { method: 'DELETE' })
        .then(r => r.json())
        .then(loadContacts);
    }

    function startEdit(id, name, phone) {
      editingId = id;
      loadContacts();
    }

    function saveEdit(id) {
      const name = document.getElementById('editName').value.trim();
      const phone = document.getElementById('editPhone').value.trim();
      fetch(API + '/' + id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone })
      })
      .then(r => r.json())
      .then(() => {
        editingId = null;
        loadContacts();
      });
    }

    function cancelEdit() {
      editingId = null;
      loadContacts();
    }

    function resetSearch() {
      document.getElementById('search').value = '';
      loadContacts();
    }

    // Initial load
    loadContacts();