
/* =========================================
   GIDY CONNECT — NAVIGATION ENGINE
   Version 4.0
   Home Dashboard Upgrade
========================================= */

(() => {
  "use strict";

  const main = document.getElementById("main-content");
  const navItems = document.querySelectorAll(".nav-item");

  if (!main) return;

  const welcome = main.querySelector(".welcome-section");
  const dashboard = main.querySelector(".dashboard-section");
  const profileSection = main.querySelector(".profile-section");
  const addButton = document.getElementById("add-account");

  if (!dashboard || !addButton) {
    console.error("Gidy Connect: Dashboard initialization failed.");
    return;
  }

  // Create independent application pages
  const homePage = document.createElement("section");
  homePage.id = "home-page";

  const connectPage = document.createElement("section");
  connectPage.id = "connect-page";

  const workspace = document.createElement("section");
  workspace.id = "gidy-workspace";

  // Put the social dashboard directly on Home
  if (welcome) welcome.remove();

  if (profileSection) profileSection.remove();

  homePage.appendChild(dashboard);

  main.replaceChildren(homePage, connectPage, workspace);

  // Application styling
  const style = document.createElement("style");

  style.textContent = `
    #home-page,
    #connect-page,
    #gidy-workspace {
      width: 100%;
      animation: gidyPageIn .25s ease;
    }

    #connect-page,
    #gidy-workspace {
      display: none;
      min-height: 70vh;
      padding-top: 30px;
      padding-bottom: 35px;
    }

    .gidy-page-heading {
      margin-bottom: 25px;
    }

    .gidy-page-heading h1 {
      font-size: 27px;
      margin-bottom: 7px;
    }

    .gidy-page-heading p {
      color: #969bb4;
      font-size: 14px;
    }

    .gidy-workspace-card {
      padding: 22px;
      margin-bottom: 18px;
      border: 1px solid rgba(154,145,255,.2);
      border-radius: 19px;
      background: #111528;
    }

    .gidy-workspace-card h3 {
      margin-bottom: 9px;
    }

    .gidy-workspace-card p {
      color: #969bb4;
      font-size: 14px;
    }

    .gidy-workspace-button {
      margin-top: 16px;
      padding: 12px 18px;
      border: 1px solid #8178ff;
      border-radius: 11px;
      background: #222541;
      color: white;
      font-weight: 700;
    }

    .gidy-empty-state {
      padding: 45px 20px;
      text-align: center;
      border: 1px solid rgba(154,145,255,.17);
      border-radius: 19px;
      background: #111528;
    }

    .gidy-empty-state .empty-icon {
      font-size: 42px;
      margin-bottom: 12px;
    }

    .gidy-empty-state p {
      color: #969bb4;
      margin-top: 8px;
      font-size: 13px;
    }

    .gidy-connect-action {
      width: 100%;
      min-height: 52px;
      margin-top: 20px;
      border: none;
      border-radius: 14px;
      background: linear-gradient(135deg,#8178ff,#43dbe9);
      color: #090b16;
      font-weight: 800;
    }

    @keyframes gidyPageIn {
      from {
        opacity: 0;
        transform: translateY(7px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;

  document.head.appendChild(style);

  // Connect page content
  connectPage.innerHTML = `
    <div class="gidy-page-heading">
      <h1>Connect Accounts</h1>
      <p>Bring all your social platforms together.</p>
    </div>

    <div class="gidy-workspace-card">
      <h3>Your Social Connections</h3>
      <p>
        Connect Facebook, Instagram, YouTube, TikTok,
        Telegram and WhatsApp to your Gidy Connect identity.
      </p>

      <button
        type="button"
        class="gidy-connect-action"
        id="gidy-connect-new-account"
      >
        + Connect a Social Account
      </button>
    </div>
  `;

  // Connect page button opens the existing account manager
  document
    .getElementById("gidy-connect-new-account")
    ?.addEventListener("click", () => {
      addButton.click();
    });

  // Workspace pages
  function renderWorkspace(page) {

    workspace.innerHTML = "";

    if (page === "inbox") {

      workspace.innerHTML = `
        <div class="gidy-page-heading">
          <h1>Inbox</h1>
          <p>Your conversations in one place.</p>
        </div>

        <div class="gidy-empty-state">
          <div class="empty-icon">✉</div>
          <h3>Your Messages</h3>
          <p>
            Your Gidy Connect conversations will
            appear here.
          </p>
          <p>
            Messaging integrations will be developed
            in a future update.
          </p>
        </div>
      `;

    } else if (page === "notifications") {

      workspace.innerHTML = `
        <div class="gidy-page-heading">
          <h1>Activity</h1>
          <p>Stay updated with your digital identity.</p>
        </div>

        <div class="gidy-empty-state">
          <div class="empty-icon">♧</div>
          <h3>No Activity Yet</h3>
          <p>
            Your account activity will appear here.
          </p>
        </div>
      `;

    } else if (page === "profile") {

      workspace.innerHTML = `
        <div class="gidy-page-heading">
          <h1>My Profile</h1>
          <p>Manage your Gidy Connect identity.</p>
        </div>

        <div class="gidy-workspace-card">
          <h3>Your Digital Identity</h3>
          <p>
            Create your personal profile and share
            your social connections through one link.
          </p>

          <button
            class="gidy-workspace-button"
            id="workspace-create-profile"
          >
            Create Your Profile
          </button>
        </div>

        <div class="gidy-workspace-card">
          <h3>Account & Security</h3>
          <p>
            Manage your login and account security
            using the profile button at the top.
          </p>
        </div>
      `;

      document
        .getElementById("workspace-create-profile")
        ?.addEventListener("click", showProfileSetup);
    }
  }

  // Profile setup screen
  function showProfileSetup() {

    workspace.innerHTML = `
      <div class="gidy-page-heading">
        <h1>Create Your Profile</h1>
        <p>Start building your digital identity.</p>
      </div>

      <div class="gidy-workspace-card">
        <h3>Personal Profile</h3>
        <p>
          Your profile setup will include your name,
          username, profile photo, biography,
          social links and privacy settings.
        </p>
        <p style="margin-top:12px">
          Profile creation will be connected to
          your Supabase database in the next phase.
        </p>
      </div>

      <button
        class="gidy-workspace-button"
        id="back-to-profile"
      >
        Back to Profile
      </button>
    `;

    document
      .getElementById("back-to-profile")
      ?.addEventListener("click", () => {
        renderWorkspace("profile");
      });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Navigation engine
  function navigate(page) {

    homePage.style.display = "none";
    connectPage.style.display = "none";
    workspace.style.display = "none";

    navItems.forEach(item => {
      item.classList.toggle(
        "active",
        item.dataset.page === page
      );
    });

    if (page === "home") {

      homePage.style.display = "block";

    } else if (page === "connections") {

      connectPage.style.display = "block";

    } else {

      workspace.style.display = "block";
      renderWorkspace(page);

    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Navigation events
  navItems.forEach(item => {

    item.addEventListener("click", () => {
      navigate(item.dataset.page);
    });

  });

  // Start on Home
  navigate("home");

  console.log(
    "Gidy Connect Navigation v4.0 initialized."
  );

})();
