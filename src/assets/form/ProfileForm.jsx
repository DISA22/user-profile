function ProfileForm({ form, setForm, saving, onSave, onCancel }) {
    function handleChange(event) {
        const { name, value } = event.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    }

    return (
        <div>
            <h2>Редактирование</h2>

            <input
                name="name"
                placeholder="Имя"
                value={form.name || ""}
                onChange={handleChange}
            />

            <input
                name="email"
                placeholder="Email"
                value={form.email || ""}
                onChange={handleChange}
            />

            <input
                name="age"
                placeholder="Возраст"
                type="number"
                value={form.age || ""}
                onChange={handleChange}
            />

            <input
                name="city"
                placeholder="Город"
                value={form.city || ""}
                onChange={handleChange}
            />

            <textarea
                name="profession"
                placeholder="О себе"
                value={form.profession || ""}
                onChange={handleChange}
            />

            <button onClick={onSave} disabled={saving}>
                {saving ? "Сохранение..." : "Сохранить"}
            </button>

            <button onClick={onCancel} disabled={saving}>
                Отменить
            </button>
        </div>
    );
}

export default ProfileForm;