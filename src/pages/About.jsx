const ITEMS = [
  [
    "React Router",
    "Multiple pages with an active-link navbar and URL params, no page reloads.",
  ],
  [
    "useEffect",
    "Posts load from an API with loading, error, and empty states.",
  ],
  [
    "Controlled forms",
    "Every field is validated as you write, then the post is added.",
  ],
];

function About() {
  return (
    <>
      <header className="hero small">
        <p className="eyebrow">ABOUT / THE PROJECT</p>
        <h1>About DevBlog</h1>
        <p className="tagline">
          A small React app built for the CSEC Dev Bootcamp.
        </p>
      </header>
      <div className="features">
        {ITEMS.map(([title, text]) => (
          <div className="card" key={title}>
            <h2>{title}</h2>
            <p className="excerpt">{text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default About;
