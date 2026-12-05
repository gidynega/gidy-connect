
/* =========================================
   GIDY CONNECT — SOCIAL ACCOUNT MANAGER
   Version 4.0
   Authentic Icons + Smart Connections
========================================= */

(() => {
  "use strict";

  const supabase = window.gidySupabase;
  const container = document.getElementById("social-platforms");
  const addButton = document.getElementById("add-account");
  const count = document.querySelector(".connection-count");

  if (!supabase || !container || !addButton) {
    console.error("Gidy Connect: Social manager initialization failed.");
    return;
  }

  // Main platforms displayed on Home
  const platforms = {
    Facebook: {
      slug: "facebook",
      color: "#1877F2",
      package: "com.facebook.katana"
    },
    Instagram: {
      slug: "instagram",
      color: "#E4405F",
      package: "com.instagram.android"
    },
    YouTube: {
      slug: "youtube",
      color: "#FF0033",
      package: "com.google.android.youtube"
    },
    TikTok: {
      slug: "tiktok",
      color: "#25F4EE",
      package: "com.zhiliaoapp.musically"
    },
    Telegram: {
      slug: "telegram",
      color: "#229ED9",
      package: "org.telegram.messenger"
    },
    WhatsApp: {
      slug: "whatsapp",
      color: "#25D366",
      package: "com.whatsapp"
    },
    X: {
      slug: "x",
      color: "#FFFFFF",
      package: "com.twitter.android"
    },
    LinkedIn: {
      slug: "linkedin",
      color: "#0A66C2",
      package: "com.linkedin.android"
    },
    Snapchat: {
      slug: "snapchat",
      color: "#FFFC00",
      package: "com.snapchat.android"
    }
  };

  const homePlatforms = [
    "Facebook",
    "Instagram",
    "YouTube",
    "TikTok",
    "Telegram",
    "WhatsApp"
  ];

  const platformNames = [
    ...Object.keys(platforms),
    "Other"
  ];

  let accounts = [];

  // =====================================
  // STYLES
  // =====================================

  const style = document.createElement("style");

  style.textContent = `
    .social-grid {
      display: grid;
      grid-template-columns: repeat(2,minmax(0,1fr));
      gap: 13px;
    }

    .sa-platform-card {
      min-width: 0;
      min-height: 185px;
      padding: 23px 10px 18px;
      border: 1px solid rgba(154,145,255,.19);
      border-radius: 24px;
      background: linear-gradient(145deg,#191b35,#111426);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 10px;
      transition: .2s ease;
    }

    .sa-platform-card:active {
      transform: scale(.97);
    }

    .sa-platform-icon {
      width: 76px;
      height: 76px;
      border: 2px solid #8178ff;
      border-radius: 23px;
      background: #20213c;
      display: grid;
      place-items: center;
      cursor: pointer;
      transition: .2s ease;
    }

    .sa-platform-icon:hover {
      box-shadow: 0 0 22px rgba(129,120,255,.25);
    }

    .sa-platform-icon img {
      width: 36px;
      height: 36px;
      object-fit: contain;
    }

    .sa-platform-card h3 {
      font-size: 15px;
      font-weight: 800;
    }

    .sa-platform-status {
      color: #969bb4;
      font-size: 12px;
    }

    .sa-platform-status.connected {
      color: #65eee4;
    }

    .sa-management {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 5px;
    }

    .sa-management button {
      padding: 7px 9px;
      border: 1px solid rgba(154,145,255,.2);
      border-radius: 8px;
      background: #242743;
      color: white;
      font-size: 10px;
      font-weight: 700;
    }

    .sa-modal {
      position: fixed;
      inset: 0;
      z-index: 5000;
      display: grid;
      place-items: center;
      padding: 16px;
      background: rgba(0,0,0,.85);
      backdrop-filter: blur(12px);
    }

    .sa-box {
      width: 100%;
      max-width: 430px;
      max-height: 85vh;
      overflow-y: auto;
      padding: 24px;
      border: 1px solid #343957;
      border-radius: 20px;
      background: #111528;
      color: white;
    }

    .sa-box h2 {
      margin-bottom: 15px;
    }

    .sa-box label {
      display: block;
      margin-top: 13px;
      font-size: 13px;
    }

    .sa-box input:not([type="checkbox"]),
    .sa-box select {
      display: block;
      width: 100%;
      padding: 13px;
      margin: 9px 0;
      border: 1px solid #39435f;
      border-radius: 10px;
      background: #090e1d;
      color: white;
      box-sizing: border-box;
    }

    .sa-actions {
      display: flex;
      gap: 9px;
      flex-wrap: wrap;
      margin-top: 15px;
    }

    .sa-actions button {
      padding: 10px 13px;
      border: 0;
      border-radius: 9px;
      font-weight: 700;
    }

    .sa-submit {
      background: #65eee4;
      color: #090b16;
    }

    .sa-cancel {
      background: #292e46;
      color: white;
    }

    .sa-delete {
      background: #692b3b;
      color: white;
    }

    .sa-edit {
      background: #34345e;
      color: white;
    }

    .sa-visibility {
      background: #16454b;
      color: #65eee4;
    }

    .sa-message {
      margin-top: 12px;
      color: #65eee4;
      font-size: 13px;
      overflow-wrap: anywhere;
    }

    .sa-message.error {
      color: #ff7777;
    }

    @media(max-width:380px) {
      .sa-platform-card {
        min-height: 165px;
      }

      .sa-platform-icon {
        width: 65px;
        height: 65px;
      }

      .sa-platform-card h3 {
        font-size: 13px;
      }
    }
  `;

  document.head.appendChild(style);

  // =====================================
  // HELPERS
  // =====================================

  function showMessage(message) {
    alert(message);
  }

  async function getUser() {
    const { data, error } = await supabase.auth.getUser();

    if (error) throw error;

    return data.user;
  }

  function closeModal() {
    document.querySelector(".sa-modal")?.remove();
  }

  function getAccount(platform) {
    return accounts.find(item =>
      item.platform === platform
    );
  }

  // =====================================
  // OPEN CONNECTED SOCIAL PROFILE
  // =====================================

  function openSocialAccount(account) {
    try {
      const url = new URL(account.account_url);

      if (!["https:", "http:"].includes(url.protocol)) {
        throw new Error("Invalid account link.");
      }

      const info = platforms[account.platform];

      // Android: attempt to open the installed native app.
      if (
        info &&
        /android/i.test(navigator.userAgent)
      ) {
        const fallback = encodeURIComponent(url.href);

        const intent =
          `intent://${url.host}${url.pathname}${url.search}` +
          `#Intent;scheme=https;package=${info.package};` +
          `S.browser_fallback_url=${fallback};end`;

        window.location.href = intent;

      } else {
        // iPhone, desktop and other devices:
        // use the platform's normal universal/web link.
        window.location.href = url.href;
      }

    } catch (error) {
      console.error("Unable to open social account:", error);
      showMessage("Unable to open this social account.");
    }
  }

  // =====================================
  // CONNECTION FORM
  // =====================================

  function openForm(account = null, selectedPlatform = null) {

    closeModal();

    const modal = document.createElement("div");
    modal.className = "sa-modal";

    modal.innerHTML = `
      <form class="sa-box">

        <h2>${account ? "Edit Account" : "Connect Account"}</h2>

        <label>Choose Social Platform</label>

        <select id="sa-platform" required></select>

        <label>Social Account Profile Link</label>

        <input
          id="sa-url"
          type="url"
          placeholder="Paste your profile link here"
          required
        >

        <label>
          <input
            id="sa-visible"
            type="checkbox"
            checked
            style="display:inline;width:auto;margin-right:8px"
          >
          Show this account publicly
        </label>

        <div class="sa-actions">

          <button class="sa-submit" type="submit">
            ${account ? "Save Changes" : "Connect Account"}
          </button>

          <button class="sa-cancel" type="button">
            Cancel
          </button>

        </div>

        <p class="sa-message" role="status"></p>

      </form>
    `;

    document.body.appendChild(modal);

    const form = modal.querySelector("form");
    const select = modal.querySelector("#sa-platform");
    const urlInput = modal.querySelector("#sa-url");
    const visibleInput = modal.querySelector("#sa-visible");
    const message = modal.querySelector(".sa-message");

    // Create platform options safely
    platformNames.forEach(name => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      select.appendChild(option);
    });

    select.value =
      account?.platform ||
      selectedPlatform ||
      "Facebook";

    if (account) {
      urlInput.value = account.account_url;
      visibleInput.checked = account.is_visible !== false;
    }

    modal.querySelector(".sa-cancel").onclick = closeModal;

    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal();
    });

    form.addEventListener("submit", async event => {

      event.preventDefault();

      const submit = form.querySelector(".sa-submit");

      submit.disabled = true;
      message.classList.remove("error");
      message.textContent = "Saving your connection...";

      try {

        const user = await getUser();

        if (!user) {
          throw new Error(
            "Please sign in before connecting a social account."
          );
        }

        const platform = select.value;
        const enteredUrl = urlInput.value.trim();
        const visible = visibleInput.checked;

        let parsedUrl;

        try {
          parsedUrl = new URL(enteredUrl);
        } catch {
          throw new Error("Please enter a valid profile URL.");
        }

        if (!["https:", "http:"].includes(parsedUrl.protocol)) {
          throw new Error("Only HTTP and HTTPS links are allowed.");
        }

        const record = {
          user_id: user.id,
          platform,
          account_url: parsedUrl.href,
          is_visible: visible
        };

        let result;

        if (account) {

          result = await supabase
            .from("social_accounts")
            .update(record)
            .eq("id", account.id)
            .eq("user_id", user.id);

        } else {

          result = await supabase
            .from("social_accounts")
            .insert(record);

        }

        if (result.error) throw result.error;

        closeModal();

        await loadAccounts();

        showMessage(
          account
            ? "Social account updated successfully!"
            : "Social account connected successfully!"
        );

      } catch (error) {

        console.error(error);

        message.textContent =
          error.message || "Unable to save account.";

        message.classList.add("error");

        submit.disabled = false;
      }
    });
  }

  // =====================================
  // EDIT ACCOUNT
  // =====================================

  function editAccount(id) {
    const account = accounts.find(item => item.id === id);

    if (account) {
      openForm(account);
    }
  }

  // =====================================
  // DELETE ACCOUNT
  // =====================================

  async function deleteAccount(id) {

    if (!confirm("Are you sure you want to remove this account?")) {
      return;
    }

    try {

      const user = await getUser();

      if (!user) throw new Error("Please sign in first.");

      const { error } = await supabase
        .from("social_accounts")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) throw error;

      await loadAccounts();

      showMessage("Account removed successfully!");

    } catch (error) {

      console.error(error);
      showMessage(error.message);
    }
  }

  // =====================================
  // PUBLIC / PRIVATE
  // =====================================

  async function toggleVisibility(id) {

    const account = accounts.find(item => item.id === id);

    if (!account) return;

    try {

      const user = await getUser();

      if (!user) throw new Error("Please sign in first.");

      const { error } = await supabase
        .from("social_accounts")
        .update({
          is_visible: !account.is_visible
        })
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) throw error;

      await loadAccounts();

    } catch (error) {

      console.error(error);
      showMessage(error.message);
    }
  }

  // =====================================
  // AUTHENTIC SOCIAL ICON
  // =====================================

  function createSocialIcon(platform) {

    const info = platforms[platform];

    const button = document.createElement("button");

    button.type = "button";
    button.className = "sa-platform-icon";
    button.style.color = info.color;

    button.setAttribute(
      "aria-label",
      `Open or connect ${platform}`
    );

    const logo = document.createElement("img");

    logo.src =
      `https://cdn.simpleicons.org/${info.slug}/${info.color.replace("#", "")}`;

    logo.alt = `${platform} logo`;

    logo.onerror = () => {
      logo.remove();

      const fallback = document.createElement("span");
      fallback.textContent = platform.charAt(0);
      fallback.style.fontSize = "27px";
      fallback.style.fontWeight = "900";

      button.appendChild(fallback);
    };

    button.appendChild(logo);

    return button;
  }

  // =====================================
  // RENDER HOME DASHBOARD
  // =====================================

  function renderAccounts() {

    container.innerHTML = "";

    const connectedCount = homePlatforms.filter(platform =>
      Boolean(getAccount(platform))
    ).length;

    if (count) {
      count.textContent = `${connectedCount} Connected`;
    }

    homePlatforms.forEach(platform => {

      const account = getAccount(platform);
      const connected = Boolean(account);

      const card = document.createElement("article");
      card.className = "sa-platform-card";

      const icon = createSocialIcon(platform);

      icon.addEventListener("click", () => {

        if (account) {
          openSocialAccount(account);
        } else {
          openForm(null, platform);
        }

      });

      const title = document.createElement("h3");
      title.textContent = platform;

      const status = document.createElement("p");

      status.className =
        connected
          ? "sa-platform-status connected"
          : "sa-platform-status";

      status.textContent =
        connected
          ? "✓ Connected"
          : "Not connected";

      card.append(icon, title, status);

      // Management controls appear only when connected
      if (connected) {

        const actions = document.createElement("div");
        actions.className = "sa-management";

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.onclick = () => editAccount(account.id);

        const visibility = document.createElement("button");

        visibility.textContent =
          account.is_visible
            ? "Make Private"
            : "Make Public";

        visibility.onclick = () =>
          toggleVisibility(account.id);

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = () => deleteAccount(account.id);

        actions.append(edit, visibility, remove);
        card.appendChild(actions);
      }

      container.appendChild(card);
    });
  }

  // =====================================
  // LOAD SUPABASE ACCOUNTS
  // =====================================

  async function loadAccounts() {

    try {

      const user = await getUser();

      if (!user) {
        accounts = [];
        renderAccounts();
        return;
      }

      const { data, error } = await supabase
        .from("social_accounts")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      accounts = data || [];

      renderAccounts();

    } catch (error) {

      console.error(
        "Gidy Connect: Loading accounts failed:",
        error
      );

      accounts = [];
      renderAccounts();
    }
  }

  // =====================================
  // ADD ACCOUNT BUTTON
  // =====================================

  addButton.addEventListener("click", event => {

    event.preventDefault();
    event.stopImmediatePropagation();

    openForm();

  }, true);

  // =====================================
  // AUTHENTICATION CHANGES
  // =====================================

  supabase.auth.onAuthStateChange(() => {

    setTimeout(() => {
      loadAccounts();
    }, 0);

  });

  // INITIALIZATION
  renderAccounts();
  loadAccounts();

  console.log(
    "Gidy Connect Social Manager v4.0 initialized."
  );

})();
