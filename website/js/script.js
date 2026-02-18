const chestButton = document.querySelector("#chest-btn");
const legsButton = document.querySelector("#legs-btn");
const backButton = document.querySelector("#back-btn");
const armsButton = document.querySelector("#arms-btn");
const searchInput = document.querySelector("#search-box");
const searchButton = document.querySelector("#search-btn");

const listGroup = document.querySelector(".list-group");

const loadWorkoutByGoal = async (muscle) => {
  if (!muscle) {
    alert("Goal not set properly");
    return;
  }

  const url = `https://student-api-proxy.onrender.com/api/workout-planner1.p.rapidapi.com/customized?time=30&equipment=dumbbells&muscle=${muscle}&fitness_level=beginner&fitness_goals=strength`;
  const options = {
    method: "GET",
    headers: {
      "X-API-Key": "646a234810135596c430f393",
    },
  };
  const response = await fetch(url, options);
  const result = await response.json();
  const data = result.data; // Your API response
  const apiData = result.data;

  // Your cost info is in result.meta
  console.log(`This call cost: $${result.meta.cost}`);
  console.log(`Remaining: $${result.meta.remaining_budget}`);

  console.log(data);

  listGroup.innerHTML = "";

  data.Exercises.forEach((exercise) => {
    const listItem = `
    <li class="list-group-item">
      ${exercise.Exercise} - ${exercise.Sets} sets × ${exercise.Reps} reps
    </li>
  `;
    listGroup.insertAdjacentHTML("beforeend", listItem);
  });

  // Add a delay between calls
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  for (let i = 0; i < 20; i++) {
    await fetch(url, options);
    await delay(1000); // Wait 1 second between calls
  }
};

chestButton.addEventListener("click", (event) => {
  event.preventDefault();
  loadWorkoutByGoal("chest");
});

legsButton.addEventListener("click", (event) => {
  event.preventDefault();
  loadWorkoutByGoal("legs");
});

backButton.addEventListener("click", (event) => {
  event.preventDefault();
  loadWorkoutByGoal("back");
});

armsButton.addEventListener("click", (event) => {
  event.preventDefault();
  loadWorkoutByGoal("arms");
});

searchInput.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    event.preventDefault;
    const searchTerm = searchInput.value.trim();
    loadWorkoutByGoal(searchTerm);
  }
});

searchButton.addEventListener("click", (e) => {
  e.preventDefault();
  const muscle = searchInput.value.trim();
  loadWorkoutByGoal(muscle);
});
