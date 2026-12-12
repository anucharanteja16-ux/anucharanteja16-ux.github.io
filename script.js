
/* =====================================================
   CYBERSECURITY PORTFOLIO
   Author: Vemula Anu Charan Teja
   Theme: Cybersecurity Hacker Theme
   ===================================================== */


/* =====================================================
   1. MATRIX BACKGROUND ANIMATION
   ===================================================== */

const canvas = document.querySelector("#matrix");
const ctx = canvas.getContext("2d");

let drops = [];
let timer;

const reduced = matchMedia("(prefers-reduced-motion: reduce)");

let running = !reduced.matches;


/* Resize canvas according to screen size */

function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;

    drops = Array(
        Math.ceil(canvas.width / 18)
    ).fill(0);
}


/* Draw Matrix animation */

function draw() {
    ctx.fillStyle = "rgba(5, 11, 8, 0.16)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#43ff9a";
    ctx.font = "15px monospace";

    const characters = "01ABCDEF";

    drops.forEach((y, i) => {

        const character = characters[
            Math.floor(Math.random() * characters.length)
        ];

        ctx.fillText(character, i * 18, y * 18);

        if (
            y * 18 > canvas.height &&
            Math.random() > 0.975
        ) {
            drops[i] = 0;
        } else {
            drops[i] = y + 1;
        }

    });
}


/* =====================================================
   2. BACKGROUND PLAY AND PAUSE CONTROL
   ===================================================== */

function sync() {

    clearInterval(timer);

    if (running) {
        timer = setInterval(draw, 90);
    } else {
        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );
    }

    document.querySelector("#motion").textContent =
        running ? "Pause background" : "Play background";
}


/* Initialize Matrix animation */

resize();
sync();

window.addEventListener("resize", resize);


/* Background control button */

document.querySelector("#motion")
    .addEventListener("click", () => {

        running = !running;
        sync();

    });


/* =====================================================
   3. INTERACTIVE CYBERSECURITY TERMINAL
   ===================================================== */

const output = document.querySelector("#output");
const input = document.querySelector("#cmd");


/* Terminal command responses */

const replies = {

    help:
        "Commands: whoami, about, projects, skills, contact, clear",

    whoami:
        "Vemula Anu Charan Teja | Cybersecurity Student",

    about:
        "B.Tech CSE Cybersecurity — Malla Reddy University",

    projects:
        "Secure File Transfer Monitoring System | " +
        "Password Cracking & Credential Attack Suite | " +
        "Financial Fraud Detection System",

    skills:
        "Python, Streamlit, Linux, Git, Security Auditing",

    contact:
        "Email: anucharanteja16@gmail.com"

};


/* =====================================================
   4. TERMINAL COMMAND EXECUTION
   ===================================================== */

document.querySelector("#command")
    .addEventListener("submit", (event) => {

        event.preventDefault();

        const raw = input.value.trim();
        const cmd = raw.toLowerCase();

        input.value = "";


        /* Ignore empty commands */

        if (!cmd) {
            return;
        }


        /* Clear terminal output */

        if (cmd === "clear") {
            output.textContent = "";
            return;
        }


        /* Display entered command */

        const line = document.createElement("div");

        line.textContent = "$ " + raw;

        output.append(line);


        /* Display command response */

        const reply = document.createElement("div");

        if (Object.hasOwn(replies, cmd)) {

            reply.textContent = replies[cmd];

        } else {

            reply.textContent =
                "Unknown command. Type help.";

        }

        output.append(reply);


        /* Automatically scroll terminal */

        output.scrollTop = output.scrollHeight;


        /* Navigate to relevant portfolio section */

        const sections = [
            "about",
            "projects",
            "skills",
            "contact"
        ];

        if (sections.includes(cmd)) {

            const section = document.getElementById(cmd);

            if (section) {
                section.scrollIntoView({
                    behavior: "smooth"
                });
            }

        }

    });


/* =====================================================
   END OF JAVASCRIPT
   ===================================================== */
