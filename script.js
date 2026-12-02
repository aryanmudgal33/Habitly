const habits = [
    { id: 1, name: "📚 Read 20 pages", streak: 7 },
    { id: 2, name: "💧 Drink 2L water", streak: 12 },
    { id: 3, name: "🏃 Exercise", streak: 4 },
    { id: 4, name: "🧘 Meditate", streak: 5 },
    { id: 5, name: "💻 Practice coding", streak: 3 }
];

const today = new Date();
const dateKey = today.toISOString().slice(0, 10);
const storageKey = "habitly-data";

let savedData = JSON.parse(localStorage.getItem(storageKey)) || {};
let completedToday = savedData[dateKey] || [];

const habitList = document.getElementById("habit-list");
const doneToday = document.getElementById("done-today");
const bestStreak = document.getElementById("best-streak");
const weekProgress = document.getElementById("week-progress");
const weeklyChart = document.getElementById("weekly-chart");

document.getElementById("today-date").textContent =
    today.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });

function saveData() {
    savedData[dateKey] = completedToday;
    localStorage.setItem(storageKey, JSON.stringify(savedData));
}

function renderHabits() {
    habitList.innerHTML = "";

    habits.forEach((habit) => {
        const isCompleted = completedToday.includes(habit.id);

        const card = document.createElement("article");
        card.className = "habit-card";

        const info = document.createElement("div");
        info.className = "habit-info";

        const name = document.createElement("h3");
        name.textContent = habit.name;

        const streak = document.createElement("p");
        streak.textContent = `${habit.streak}-day streak`;

        const button = document.createElement("button");
        button.className = "complete-button";
        button.type = "button";
        button.textContent = isCompleted ? "✓ Completed" : "Complete";

        if (isCompleted) {
            button.classList.add("completed");
        }

        button.addEventListener("click", () => {
            if (completedToday.includes(habit.id)) {
                completedToday = completedToday.filter(id => id !== habit.id);
            } else {
                completedToday.push(habit.id);
            }

            saveData();
            renderHabits();
            updateSummary();
            renderWeeklyChart();
        });

        info.append(name, streak);
        card.append(info, button);
        habitList.appendChild(card);
    });
}

function updateSummary() {
    doneToday.textContent = `${completedToday.length}/${habits.length}`;

    const highestStreak = Math.max(...habits.map(habit => habit.streak));
    bestStreak.textContent = `${highestStreak} days`;

    const totalPossible = habits.length * 7;
    let completedThisWeek = 0;

    for (let i = 0; i < 7; i++) {
        const day = new Date(today);
        day.setDate(today.getDate() - i);
        const key = day.toISOString().slice(0, 10);
        completedThisWeek += (savedData[key] || []).length;
    }

    const percentage = Math.round((completedThisWeek / totalPossible) * 100);
    weekProgress.textContent = `${percentage}%`;
}

function renderWeeklyChart() {
    weeklyChart.innerHTML = "";

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    for (let i = 6; i >= 0; i--) {
        const day = new Date(today);
        day.setDate(today.getDate() - i);
        const key = day.toISOString().slice(0, 10);
        const count = (savedData[key] || []).length;
        const height = (count / habits.length) * 100;

        const dayColumn = document.createElement("div");
        dayColumn.className = "chart-day";

        const track = document.createElement("div");
        track.className = "chart-bar-track";

        const bar = document.createElement("div");
        bar.className = "chart-bar";
        bar.style.height = `${height}%`;

        const label = document.createElement("span");
        label.textContent = days[day.getDay()];

        track.appendChild(bar);
        dayColumn.append(track, label);
        weeklyChart.appendChild(dayColumn);
    }
}

document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    document.getElementById("theme-toggle").textContent =
        isDark ? "☀️ Light mode" : "🌙 Dark mode";
});

renderHabits();
updateSummary();
renderWeeklyChart();
