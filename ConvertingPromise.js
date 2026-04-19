//promise
function getUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id, name: "Precious" }), 1000);
  });
}

getUser(1)
  .then(user => console.log(user))
  .catch(err => console.error(err));


//async/await
async function fetchUser() {
  try {
    const user = await getUser(1);
    console.log(user);
  } catch (err) {
    console.error(err);
  }
}

fetchUser();

//Error Handling with try/catch
function riskyTask() {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject("Something failed"), 1000);
  });
}

async function runTask() {
  try {
    const result = await riskyTask();
    console.log(result);
  } catch (error) {
    console.error("Caught error:", error);
  }
}

runTask();

//Sequential vs Parallel Execution

//sequential
async function sequential() {
  const a = await step1();
  const b = await step2();
  const c = await step3();

  console.log(a, b, c);
}

//parallel
async function parallel() {
  const [a, b, c] = await Promise.all([
    step1(),
    step2(),
    step3()
  ]);

  console.log(a, b, c);
}

