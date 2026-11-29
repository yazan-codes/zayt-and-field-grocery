import { useContext, useState } from "react";
import { AuthContext } from "../../../context/Context";
import { API_BASE_URL } from "../../../data/apiBaseUrl";
import { toast } from "react-toastify";
import { toastIcons } from "../../../data/toastIcons.js";
import "../Setting/Setting.css";

const preferenceOptions = [
  { key: "orderUpdates", label: "Order updates" },
  { key: "deliveryUpdates", label: "Delivery updates" },
  { key: "emailOffers", label: "Email offers" },
  { key: "smsUpdates", label: "SMS updates" },
];

function Notification() {
  const { user, setUser } = useContext(AuthContext);
  const [preferences, setPreferences] = useState(() => user.notificationSettings ?? {});
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");

  async function savePreferences(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setStatus("");
    try {
      const response = await fetch(`${API_BASE_URL}/users/${encodeURIComponent(user.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notificationSettings: preferences }),
      });
      if (!response.ok) throw new Error("Could not save your preferences");
      const savedUser = await response.json();
      setUser((current) => current?.id === user.id ? { ...current, notificationSettings: savedUser.notificationSettings } : current);
      toast.success("Notification preferences saved.", { icon: toastIcons.preferencesSaved });
    } catch {
      setStatus("Could not save your preferences. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="account-settings__panel account-settings">
      <header className="account-settings__header"><h1>Notifications</h1></header>
      <form className="account-settings__body" onSubmit={savePreferences}>
        <fieldset disabled={saving} className="d-flex flex-column gap-3">
          {preferenceOptions.map(({ key, label }) => (
            <label key={key} className="form-check form-switch">
              <input className="form-check-input" type="checkbox" checked={Boolean(preferences[key])}
                onChange={(event) => {
                  const checked = event.target.checked;
                  setPreferences((current) => ({ ...current, [key]: checked }));
                  setStatus("");
                }} />
              <span className="form-check-label">{label}</span>
            </label>
          ))}
        </fieldset>
        <button type="submit" className="zayt-field-button account-settings__button mt-4" disabled={saving}>
          {saving ? "Saving..." : "Save preferences"}
        </button>
        {status && <p className="zayt-field-form-status mt-3">{status}</p>}
      </form>
    </section>
  );
}

export default Notification
