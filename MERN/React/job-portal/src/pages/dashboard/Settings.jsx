import { useState } from "react";

function Settings() {
  const [notifications, setNotifications] =
    useState(true);

  const [emailAlerts, setEmailAlerts] =
    useState(true);

  return (
    <div>

      <h1>Settings</h1>

      <div className="settings-card">

        <div className="setting-row">

          <div>
            <h3>Notifications</h3>
            <p>
              Receive application notifications.
            </p>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={(event) =>
              setNotifications(
                event.target.checked
              )
            }
          />

        </div>

        <div className="setting-row">

          <div>
            <h3>Email Job Alerts</h3>
            <p>
              Receive emails about matching jobs.
            </p>
          </div>

          <input
            type="checkbox"
            checked={emailAlerts}
            onChange={(event) =>
              setEmailAlerts(
                event.target.checked
              )
            }
          />

        </div>

      </div>

    </div>
  );
}

export default Settings;