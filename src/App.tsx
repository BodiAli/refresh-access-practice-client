import "./App.css";

async function apiFetch() {
  let res = await fetch("http://localhost:3000/users/info", {
    credentials: "include",
  });

  if (res.status === 401) {
    const refreshRes = await fetch("http://localhost:3000/auth/refresh-token", {
      credentials: "include",
      method: "POST",
    });

    if (!refreshRes.ok) {
      throw new Error("Session expired, please login again");
    }

    res = await fetch("http://localhost:3000/users/info", {
      credentials: "include",
    });
  }
  return res;
}

function App() {
  return (
    <div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();

          const form = e.currentTarget;

          const formData = new FormData(form);
          const username = formData.get("username");
          const password = formData.get("password");

          try {
            const res = await fetch("http://localhost:3000/auth/login", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ username, password }),
              credentials: "include",
            });

            if (!res.ok) {
              console.log("not ok", res);
              const notOkData = await res.json();
              console.log("not ok", notOkData);
              return;
            }

            const data = await res.json();

            console.log("data", data);
          } catch (error) {
            console.log("Catch", error);
          }
        }}
      >
        <h1>Login</h1>
        <input type="text" name="username" placeholder="username" />
        <input type="text" name="password" placeholder="password" />
        <button type="submit">Login</button>
      </form>
      <form
        onSubmit={async (e) => {
          e.preventDefault();

          const form = e.currentTarget;

          const formData = new FormData(form);
          const username = formData.get("username");
          const password = formData.get("password");
          const passwordConfirmation = formData.get("passwordConfirmation");

          try {
            const res = await fetch("http://localhost:3000/auth/sign-up", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ username, password, passwordConfirmation }),
              credentials: "include",
            });

            if (!res.ok) {
              console.log("not ok", res);
              const notOkData = await res.json();
              console.log("not ok", notOkData);
              return;
            }

            const data = await res.json();

            console.log("data", data);
          } catch (error) {
            console.log("Catch", error);
          }
        }}
      >
        <h1>Register</h1>
        <input type="text" name="username" placeholder="username" />
        <input type="text" name="password" placeholder="password" />
        <input type="text" name="passwordConfirmation" placeholder="confirm password" />
        <button type="submit">Register</button>
      </form>
      <div>
        <h1>Get user</h1>
        <button
          onClick={async (e) => {
            e.preventDefault();

            try {
              const res = await apiFetch();
              const data = await res.json();

              console.log("data", data);
            } catch (error) {
              console.log("Catch", error);
            }
          }}
          type="button"
        >
          Get user
        </button>
      </div>
      <div>
        <h1>logout user</h1>
        <button
          onClick={async (e) => {
            e.preventDefault();

            try {
              const res = await fetch("http://localhost:3000/auth/logout", {
                credentials: "include",
              });

              if (!res.ok) {
                console.log("not ok", res);
                const notOkData = await res.json();
                console.log("not ok", notOkData);
                return;
              }

              const data = await res.json();

              console.log("data", data);
            } catch (error) {
              console.log("Catch", error);
            }
          }}
          type="button"
        >
          logout user
        </button>
      </div>
    </div>
  );
}

export default App;
