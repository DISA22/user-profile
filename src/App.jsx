import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "./assets/api/profileApi";
import ProfileForm from "./assets/form/ProfileForm";

function App() {
    const [profile, setProfile] = useState(null);
    const [form, setForm] = useState({});
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState("");

    useEffect(() => {
        async function loadProfile() {
            try {
                setLoading(true);
                setError(null);

                const data = await getProfile();

                setProfile(data);
                setForm(data);
            } catch (err) {
                setError("Не удалось загрузить профиль");
            } finally {
                setLoading(false);
            }
        }

        loadProfile();
    }, []);

    async function handleSave() {
        try {
            setSaving(true);
            setError(null);
            setSuccess("");

            const updatedProfile = await updateProfile(form);

            setProfile(updatedProfile);
            setForm(updatedProfile);
            setSuccess("Профиль успешно сохранён");
        } catch (err) {
            setError("Не удалось сохранить профиль");
        } finally {
            setSaving(false);
        }
    }

    function handleCancel() {
        setForm(profile);
        setError(null);
        setSuccess("");
    }

    if (loading) {
        return <h1>Загрузка...</h1>;
    }

    return (
        <div>
            <h1>Профиль пользователя</h1>

            {error && <p>{error}</p>}
            {success && <p>{success}</p>}

            <div>
                <h2>Сохранённый профиль</h2>
                <p>Имя: {profile?.name}</p>
                <p>Email: {profile?.email}</p>
                <p>Возраст: {profile?.age}</p>
                <p>Город: {profile?.city}</p>
                <p>О себе: {profile?.profession}</p>
            </div>

            <ProfileForm
                form={form}
                setForm={setForm}
                saving={saving}
                onSave={handleSave}
                onCancel={handleCancel}
            />
        </div>
    );
}

export default App;