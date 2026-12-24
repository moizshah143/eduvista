import { createClient } from "https://esm.sh/@supabase/supabase-js@2.120.0";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./supabase-config.js";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});
window.eduvistaSupabase = supabase;

const $ = (selector, root = document) => root.querySelector(selector);
const message = (node, text, kind = "info") => {
  if (!node) return;
  node.textContent = text;
  node.dataset.kind = kind;
};
const accountMessage = $("#account-message");

async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

async function redirectIfSignedIn() {
  try {
    const session = await getSession();
    if (session && document.body.dataset.page === "account") {
      window.location.replace("dashboard.html");
    }
  } catch (error) {
    console.error("Session check failed:", error);
  }
}

const tabButtons = document.querySelectorAll("[data-account-tab]");
tabButtons.forEach(button => button.addEventListener("click", () => {
  const selected = button.dataset.accountTab;
  tabButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll("[data-account-panel]").forEach(panel => {
    panel.hidden = panel.dataset.accountPanel !== selected;
  });
  message(accountMessage, "");
}));

const signupForm = $("#signup-form");
if (signupForm) signupForm.addEventListener("submit", async event => {
  event.preventDefault();
  const submit = signupForm.querySelector('button[type="submit"]');
  const displayName = $("#display-name").value.trim();
  const email = $("#signup-email").value.trim();
  const password = $("#signup-password").value;
  if (!displayName || !email || password.length < 8) {
    message(accountMessage, "Enter your name, a valid email address and a password with at least 8 characters.", "error");
    return;
  }
  submit.disabled = true;
  message(accountMessage, "Creating your account…");
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName } }
    });
    if (error) throw error;
    if (data.session) {
      window.location.assign("dashboard.html");
    } else {
      message(accountMessage, "Your sign-up request was received. Check your inbox and sign in after email verification.", "success");
      signupForm.reset();
    }
  } catch (error) {
    message(accountMessage, error.message || "Your account could not be created. Please try again.", "error");
  } finally {
    submit.disabled = false;
  }
});

const loginForm = $("#login-form");
if (loginForm) loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  const submit = loginForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  message(accountMessage, "Signing in…");
  try {
    const { error } = await supabase.auth.signInWithPassword({
      email: $("#login-email").value.trim(),
      password: $("#login-password").value
    });
    if (error) throw error;
    window.location.assign("dashboard.html");
  } catch (error) {
    message(accountMessage, error.message || "Sign-in failed. Check your details and try again.", "error");
  } finally {
    submit.disabled = false;
  }
});

const dashboard = $("#student-dashboard");
if (dashboard) {
  (async () => {
    try {
      const session = await getSession();
      if (!session) {
        window.location.replace("account.html");
        return;
      }
      const user = session.user;
      const { data: profile } = await supabase
        .from("profiles").select("display_name").eq("user_id", user.id).maybeSingle();
      $("#student-name").textContent = profile?.display_name || user.user_metadata?.display_name || "Student";
      $("#student-email").textContent = user.email || "";
      const [{ count: completedCount, error: progressError }, { data: recentResults, error: quizError }] = await Promise.all([
        supabase.from("lesson_progress").select("*", { count: "exact", head: true }).eq("completed", true),
        supabase.from("quiz_results").select("quiz_slug, score, total_questions, created_at").order("created_at", { ascending: false }).limit(5)
      ]);
      if (progressError) throw progressError;
      if (quizError) throw quizError;
      $("#completed-count").textContent = String(completedCount || 0);
      const list = $("#recent-results");
      if (!recentResults?.length) {
        list.innerHTML = '<p class="dashboard-empty">No quiz attempts have been saved yet. Open a lesson and try a quick check.</p>';
      } else {
        list.replaceChildren(...recentResults.map(result => {
          const item = document.createElement("div");
          item.className = "result-row";
          const name = document.createElement("strong");
          name.textContent = result.quiz_slug.replace(/-/g, " ");
          const score = document.createElement("span");
          score.textContent = result.score + " / " + result.total_questions;
          item.append(name, score);
          return item;
        }));
      }
    } catch (error) {
      message($("#dashboard-message"), error.message || "The dashboard could not be loaded.", "error");
    }
  })();

  $("#signout-button").addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();
    if (error) message($("#dashboard-message"), error.message, "error");
    else window.location.replace("account.html");
  });
}

// Add a save-progress action to each lesson. The database only accepts rows owned by the signed-in user.
document.querySelectorAll(".lesson-article, .topic-lesson").forEach(lesson => {
  if (!lesson.id || lesson.querySelector("[data-save-progress]")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "progress-save-button";
  button.dataset.saveProgress = lesson.id;
  button.textContent = "Mark lesson complete";
  const host = lesson.querySelector(".practice-workspace") || lesson;
  host.append(button);
  button.addEventListener("click", async () => {
    try {
      const session = await getSession();
      if (!session) {
        window.location.href = "account.html";
        return;
      }
      button.disabled = true;
      const { error } = await supabase.from("lesson_progress").upsert({
        user_id: session.user.id,
        lesson_slug: lesson.id,
        completed: true,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id,lesson_slug" });
      if (error) throw error;
      button.textContent = "Completed ✓";
      button.classList.add("is-complete");
    } catch (error) {
      button.textContent = error.message || "Save failed";
      button.disabled = false;
    }
  });
});

// Persist each quick-check attempt for the signed-in student.
document.addEventListener("click", async event => {
  const option = event.target.closest(".quiz-options button[data-correct]");
  if (!option) return;
  const quiz = option.closest(".quiz-card");
  if (quiz?.dataset.resultSaved === "true" || quiz?.dataset.resultSaving === "true") return;
  if (quiz) quiz.dataset.resultSaving = "true";
  try {
    const session = await getSession();
    if (!session) {
      if (quiz) delete quiz.dataset.resultSaving;
      return;
    }
    const slug = quiz?.querySelector("h3")?.textContent.trim().toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "lesson-quick-check";
    const { error } = await supabase.from("quiz_results").insert({
      user_id: session.user.id,
      quiz_slug: slug,
      score: option.dataset.correct === "true" ? 1 : 0,
      total_questions: 1
    });
    if (error) throw error;
    if (quiz) {
      quiz.dataset.resultSaved = "true";
      delete quiz.dataset.resultSaving;
    }
  } catch (error) {
    if (quiz) delete quiz.dataset.resultSaving;
    console.warn("Quiz result was not saved:", error.message);
  }
});

redirectIfSignedIn();
