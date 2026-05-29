class Cruds {
    mode = "";
    recordId = "";

    get(id) {
        return document.getElementById(id);
    }

    async updateTable() {
        const response = await fetch("api/integration.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "getAll" })
        });
        const result = await response.json();
        this.get("tableBody").innerHTML = "";
        for (let i = 0; i < result.length; i++) {
            this.get("tableBody").innerHTML += `
                <tr>
                    <td>${result[i].id}</td>
                    <td>${result[i].name}</td>
                    <td>${result[i].age}</td>
                    <td>
                        <button onclick="crud.openEdit('update', ${result[i].id}, '${result[i].name}', ${result[i].age});" class="btn btn-primary">Edit</button>
                        <button onclick="crud.delete(${result[i].id});" class="btn btn-sm btn-danger">Delete</button>
                    </td>
                </tr>
            `;
        }
    }

    open(mode) {
        this.mode = mode;
        this.get("dialog").showModal();
    }

    openEdit(mode, recordId, recordName, recordAge){
        this.mode = mode;
        this.recordId = recordId;
        this.get("nameField").value = recordName;
        this.get("ageField").value = recordAge;
        this.get("dialog").showModal();
    }

    close() {
        this.get("dialog").close();
        this.get("nameField").value = "";
        this.get("ageField").value = "";
    }

    checkValues(){
        if(this.get("nameField").value.trim() === "") throw new Error("please fill the fields before submitting");
        if(isNaN(this.get("ageField").value.trim()) || this.get("ageField").value.trim() === "") throw new Error("input the correct data for age");
    }

    async submitCreate() {
        const name = this.get("nameField").value;
        const age = this.get("ageField").value;
        this.checkValues();
        const response = await fetch("api/integration.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "create", name, age })
        });
        const result = await response.json();
        if (result.success) {
            this.close();
            this.updateTable();
            alert("Record created!");
        } else {
            alert("Something went wrong!");
        }
    }

    async submitUpdate(){
        const name = this.get("nameField").value;
        const age = this.get("ageField").value;
        this.checkValues();
        const response = await fetch("api/integration.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "update", id: this.recordId, name, age})
        });
        const result = await response.json();
        if (result.success) {
            this.close();
            this.updateTable();
            alert("Record updated!");
        } else {
            alert("Something went wrong!");
        }
    }

    async delete(recordId){
        const response = await fetch("api/integration.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "delete", id: recordId})
        });
        const result = await response.json();
        if (result.success) {
            this.updateTable();
            alert("Record deleted!");
        } else {
            alert("Something went wrong!");
        }
    }

    async submitSearch(){
        const name = this.get("nameField").value;
        const age = this.get("ageField").value;
        this.checkValues();
        const response = await fetch("api/integration.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({action: "search", name, age})
        });
        const result = await response.json();
        this.get("tableBody").innerHTML = "";
        for (let i = 0; i < result.length; i++) {
            this.get("tableBody").innerHTML += `
                <tr>
                    <td>${result[i].id}</td>
                    <td>${result[i].name}</td>
                    <td>${result[i].age}</td>
                    <td>
                        <button onclick="crud.openEdit('update', ${result[i].id}, '${result[i].name}', ${result[i].age});" class="btn btn-sm btn-warning">Edit</button>
                        <button onclick="crud.delete(${result[i].id});" class="btn btn-sm btn-danger">Delete</button>
                    </td>
                </tr>
            `;
        }
    }
}

const crud = new Cruds();

crud.updateTable();
crud.get("createButton").addEventListener("click", () => crud.open("create"));
crud.get("cancelButton").addEventListener("click", () => crud.close());
crud.get("searchButton").addEventListener("click", () => crud.open("search"));
crud.get("submitButton").addEventListener("click", async () => {
    try {
        if (crud.mode === "create") await crud.submitCreate();
        if (crud.mode === "update") await crud.submitUpdate();
        if (crud.mode === "search") await crud.submitSearch();
    } catch(e) {
        alert(e.message);
    }
});