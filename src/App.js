function App() {
  return (
    <div>
      {/* Top-level heading */}
      <h1>Hi, I'm Henry Hinga Macharia</h1>

      {/* Image with descriptive alt text */}
      <img
        src="https://via.placeholder.com/150"
        alt="profile"
        style={{ borderRadius: "8px", width: "150px", height: "150px" }}
      />

      {/* Second-level heading */}
      <h2>About Me</h2>

      {/* Biography paragraph */}
      <p>
        I'm a software engineer passionate about building web applications and
        solving real-world problems with code. I love working with React,
        debugging, and continuously improving my skills.
      </p>

      {/* Links to GitHub and LinkedIn */}
      <ul>
        <li>
          <a
            href="https://github.com/henryhinga"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            href="https://linkedin.com/in/henryhinga"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </div>
  );
}

export default App;
