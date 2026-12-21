(() => {
    "use strict";

    const list = document.getElementById("profileList");
    const heading = document.getElementById("profileHeading");
    const unlockForm = document.getElementById("unlockForm");
    const unlockPassword = document.getElementById("unlockPassword");
    const createForm = document.getElementById("createForm");
    const profileActions = document.getElementById("profileActions");
    const profileName = document.getElementById("profileName");
    const newPassword = document.getElementById("newPassword");
    const confirmPassword = document.getElementById("confirmPassword");
    const status = document.getElementById("status");
    let profiles = [];
    let selectedId = "";

    function setBusy(form, busy) {
        for (const button of form.querySelectorAll("button")) button.disabled = busy;
    }

    async function loadProfiles() {
        try {
            profiles = await window.jupiterProfiles.list();
            list.replaceChildren();
            selectedId = "";
            unlockForm.hidden = true;
            profileActions.hidden = profiles.length === 0;
            heading.textContent = profiles.length ? "Who’s browsing?" : "Create your first profile";
            if (profiles.length === 0) {
                createForm.hidden = false;
                profileActions.hidden = true;
                return;
            }
            createForm.hidden = true;
            let recoverySelection = null;
            for (const profile of profiles) {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "profile-entry";
                button.dataset.profileId = profile.id;
                button.textContent = profile.name;
                const caption = document.createElement("span");
                caption.textContent = profile.recoveryAvailable
                    ? profile.recoveryError
                        ? `Recovery available — last checkpoint failed: ${profile.recoveryError}`
                        : "Recovery available — enter your password to reopen; Jupiter will secure it in the background"
                    : "Password required";
                button.appendChild(caption);
                button.addEventListener("click", () => {
                    selectedId = profile.id;
                    for (const entry of list.querySelectorAll(".profile-entry")) entry.classList.toggle("selected", entry === button);
                    unlockForm.hidden = false;
                    unlockPassword.value = "";
                    unlockPassword.focus();
                    status.textContent = "";
                });
                list.appendChild(button);
                if (!recoverySelection && profile.recoveryAvailable) recoverySelection = { profile, button };
            }
            if (recoverySelection) {
                selectedId = recoverySelection.profile.id;
                recoverySelection.button.classList.add("selected");
                unlockForm.hidden = false;
                heading.textContent = "Recover your profile";
                status.textContent = recoverySelection.profile.recoveryError
                    ? `Jupiter kept this recovery copy. Enter your password to reopen it. Last checkpoint error: ${recoverySelection.profile.recoveryError}`
                    : "Your recovery copy is preserved on this PC. Enter your password to reopen it.";
                requestAnimationFrame(() => unlockPassword.focus());
            }
        } catch {
            status.textContent = "Could not read the profile list.";
        }
    }

    unlockForm.addEventListener("submit", async event => {
        event.preventDefault();
        if (!selectedId) return;
        status.textContent = "Opening profile…";
        setBusy(unlockForm, true);
        try {
            const result = await window.jupiterProfiles.unlock(selectedId, unlockPassword.value);
            if (!result?.success) status.textContent = result?.error || "Could not open that profile.";
        } catch {
            status.textContent = "Could not open that profile.";
        } finally {
            unlockPassword.value = "";
            setBusy(unlockForm, false);
        }
    });

    document.getElementById("addProfile").addEventListener("click", () => {
        createForm.hidden = false;
        profileActions.hidden = true;
        unlockForm.hidden = true;
        heading.textContent = "Add a profile";
        profileName.focus();
    });

    document.getElementById("cancelCreate").addEventListener("click", () => {
        createForm.reset();
        createForm.hidden = true;
        profileActions.hidden = profiles.length === 0;
        heading.textContent = "Who’s browsing?";
        status.textContent = "";
    });

    createForm.addEventListener("submit", async event => {
        event.preventDefault();
        if (newPassword.value !== confirmPassword.value) {
            status.textContent = "The passwords don’t match.";
            confirmPassword.focus();
            return;
        }
        status.textContent = "Creating profile…";
        setBusy(createForm, true);
        try {
            const result = await window.jupiterProfiles.create(profileName.value, newPassword.value);
            if (!result?.success) status.textContent = result?.error || "Could not create the profile.";
        } catch {
            status.textContent = "Could not create the profile.";
        } finally {
            newPassword.value = "";
            confirmPassword.value = "";
            setBusy(createForm, false);
        }
    });

    void loadProfiles();
})();
